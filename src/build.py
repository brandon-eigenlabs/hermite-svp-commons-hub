"""Build the standalone offline Research Library HTML for Hermite SVP from verified edition-NNN and wiki-NNN Git tags."""
from collections import Counter, defaultdict
from fractions import Fraction
import hashlib
import json
import math
import os
from pathlib import Path
import re
import subprocess
import sys

here = Path(__file__).resolve().parent
repo = Path(os.environ.get("HUB", here.parent)).resolve()
ed = int(sys.argv[1])
code = f"{ed:03d}"
wiki = f"wiki-{code}"
store = f"edition-{code}"


def require(cond, msg):
    if not cond:
        raise RuntimeError(msg)


def git(*args):
    return subprocess.check_output(["git", "-C", str(repo), *args])


def at(ref, path):
    return git("show", f"{ref}:{path}")


tag_text = git("cat-file", "-p", store).decode("utf-8")
collection = re.search(r"\nCollection ([0-9a-f]{64})\n", tag_text)[1]
edition = re.search(r"\nEdition ([0-9a-f]{64})\n", tag_text)[1]
approval = re.search(r"\nApproval ([0-9a-f]{64})\n", tag_text)[1]
inv_tag = re.search(r"\nInventory (sha256:[0-9a-f]{64})\n", tag_text)[1]
store_commit = re.search(r"\nStore ([0-9a-f]{40})\n", tag_text)[1]
reader_commit = re.search(r"\nReader ([0-9a-f]{40})\n", tag_text)[1]

sig_paths = [
    p for p in git("ls-tree", "-r", "--name-only", store).decode("utf-8").splitlines()
    if p.endswith("/" + approval)
]
require(len(sig_paths) == 1, f"Expected 1 approval statement for {approval}, got {sig_paths}")
approval_stmt = json.loads(at(store, sig_paths[0]))
signed_members = approval_stmt["body"]["contents"]["members"]

inv_bytes = at(wiki, "inventory.json")
inv_digest = "sha256:" + hashlib.sha256(inv_bytes).hexdigest()
require(inv_digest == inv_tag, f"Inventory digest mismatch: {inv_digest} != {inv_tag}")
require(at(store, "blobs/sha256/" + inv_digest[7:]) == inv_bytes, "Store/wiki inventory blob mismatch")
inv = json.loads(inv_bytes)
require(inv["collection"] == collection, "Collection ID mismatch between tag and inventory.json")

members = {m["path"]: m["content"] for m in inv["files"]}
members["inventory.json"] = inv_digest
want = Counter([(m["role"], m["content"]) for m in inv["files"]] + [("inventory", inv_digest)])
have = Counter((m["role"], m["content"]) for m in signed_members)
require(len(members) == len(inv["files"]) + 1 == len(signed_members), "Signed member count mismatch")
require(want == have, "Signed approval members differ from inventory.json")


def verified_bytes(path):
    b = at(wiki, path)
    digest = "sha256:" + hashlib.sha256(b).hexdigest()
    require(digest == members[path], f"Hash mismatch for {path}")
    require(at(store, "blobs/sha256/" + digest[7:]) == b, f"Store/wiki mismatch for {path}")
    return b


def get_json(path):
    return json.loads(verified_bytes(path).decode("utf-8"))


def get_text(path):
    return verified_bytes(path).decode("utf-8")


# Verify ALL members listed in inventory.json byte-for-byte
for path in sorted(members):
    verified_bytes(path)

frontier = get_json("data/frontier.json")
subs_doc = get_json("data/submissions.json")
bib_doc = get_json("data/bibliography.json")
leads_doc = get_json("data/leads.json")
negs_doc = get_json("data/negatives.json")
unacc_doc = get_json("data/unaccepted.json")
credits_doc = get_json("data/submission-credits.json")
graph_doc = get_json("data/semantic-graph.jsonld")

urn_to_path = {f"urn:rc:{m['content']}": m["path"] for m in inv["files"]}


def parse_md_title(md_text, fallback):
    for line in md_text.splitlines():
        if line.startswith("# "):
            return line[2:].strip()
    return fallback


def strip_frontmatter(md_text):
    if md_text.startswith("---\n"):
        end = md_text.find("\n---\n", 4)
        if end != -1:
            return md_text[end + 5 :].lstrip()
    return md_text


def first_paragraph(md_text):
    body = strip_frontmatter(md_text)
    buf = []
    for line in body.splitlines():
        s = line.strip()
        if not s:
            if buf:
                break
            continue
        if s.startswith("#") or s.startswith(">") or s.startswith("|") or s.startswith("```"):
            if buf:
                break
            continue
        buf.append(s)
    return " ".join(buf)[:360]


# Concepts from concepts/*.md + semantic graph neighbors
concept_neighbors = {}
for node in graph_doc["@graph"]:
    p = node.get("rc:path", "")
    if p.startswith("concepts/") and p.endswith(".md"):
        cid = p[len("concepts/") : -3]
        rels = []
        for r in node.get("rc:relations", []):
            tp = urn_to_path.get(r.get("target", ""), "")
            if tp.startswith("concepts/") and tp.endswith(".md"):
                rels.append(tp[len("concepts/") : -3])
        concept_neighbors[cid] = sorted(set(rels))

topics = {}
for m in inv["files"]:
    p = m["path"]
    if p.startswith("concepts/") and p.endswith(".md"):
        cid = p[len("concepts/") : -3]
        raw = get_text(p)
        body = strip_frontmatter(raw)
        topics[cid] = {
            "id": cid,
            "title": m.get("title") or parse_md_title(body, cid),
            "summary": first_paragraph(raw),
            "body": body,
            "path": p,
            "neighbors": concept_neighbors.get(cid, []),
        }

# Live multi-track frontier summary & non-dominated points per track
all_rows = frontier["accepted_submissions"]
frontier_by_id = {}
for x in all_rows:
    sid = x["submission_id"]
    require(sid not in frontier_by_id, f"Duplicate submission_id in data/frontier.json: {sid}")
    frontier_by_id[sid] = x


def _exact_pt(row):
    me = row["metrics_exact"]
    g_frac = Fraction(me["gamma_exact"])
    require(g_frac > 0, f"Non-positive gamma_exact on {row.get('submission_id')}: {me['gamma_exact']}")
    return (int(me["W_exact"]), int(me["S_exact"]), g_frac)


def _strictly_dominates(a, b):
    return a[0] <= b[0] and a[1] <= b[1] and a[2] <= b[2] and (a[0] < b[0] or a[1] < b[1] or a[2] < b[2])


def compute_frontier_views(tracks_meta, accepted_rows, require_fsw=False):
    nd_list = [r for r in accepted_rows if r["promotion_status"] == "pareto-frontier"]
    solvers_list = sorted({r["solver"] for r in accepted_rows})
    nd_counter = Counter(r["solver"] for r in nd_list)
    first_nd_result = {}
    for r in nd_list:
        rk = (
            int(r["track"].split("-")[1]),
            r.get("created_at") or "\uffff",
            r["submission_id"],
        )
        s = r["solver"]
        if s not in first_nd_result or rk < first_nd_result[s]:
            first_nd_result[s] = rk
    top_counts = sorted(
        nd_counter.items(),
        key=lambda kv: (-kv[1], first_nd_result[kv[0]]),
    )[:12]

    by_track_all = defaultdict(list)
    for r in accepted_rows:
        by_track_all[r["track"]].append(r)

    by_track_nd = defaultdict(list)
    for r in nd_list:
        g_frac = Fraction(r["metrics_exact"]["gamma_exact"])
        g_val = float(g_frac)
        require(math.isfinite(g_val) and g_val > 0, f"Invalid float gamma on {r['submission_id']}")
        raw_ts = r.get("created_at") or ""
        by_track_nd[r["track"]].append({
            "id": r["submission_id"],
            "short": r["submission_id"][:8],
            "solver": r["solver"],
            "W": r["metrics_exact"]["W_exact"],
            "S": r["metrics_exact"]["S_exact"],
            "gamma": r["metrics_exact"]["gamma_exact"],
            "gamma_num": round(g_val, 6),
            "eval_ref": (r.get("evaluation_source_ref") or "")[:8],
            "created_at": raw_ts[:19] + "Z" if raw_ts else "",
            "_full_ts": raw_ts or "\uffff",
        })

    raw_nd_ids = set()
    fsw_expected_ids = set()
    raw_nd_total = 0
    exact_tie_dups_total = 0
    out_tracks = []
    for t in sorted(tracks_meta, key=lambda x: int(x["name"].split("-")[1])):
        tname = t["name"]
        dim = int(tname.split("-")[1])
        t_all = by_track_all.get(tname, [])
        t_pts = {r["submission_id"]: _exact_pt(r) for r in t_all}
        t_raw_nd = [
            r for r in t_all
            if not any(_strictly_dominates(t_pts[o["submission_id"]], t_pts[r["submission_id"]]) for o in t_all if o["submission_id"] != r["submission_id"])
        ]
        by_exact_tuple = defaultdict(list)
        for r in t_raw_nd:
            raw_nd_ids.add(r["submission_id"])
            by_exact_tuple[t_pts[r["submission_id"]]].append(r)
        for group in by_exact_tuple.values():
            winner = min(group, key=lambda r: (r.get("created_at") or "\uffff", r["submission_id"]))
            fsw_expected_ids.add(winner["submission_id"])
        t_raw_count = len(t_raw_nd)
        t_tie_dups = t_raw_count - len(by_exact_tuple)
        raw_nd_total += t_raw_count
        exact_tie_dups_total += t_tie_dups

        pts = sorted(
            by_track_nd.get(tname, []),
            key=lambda x: (
                Fraction(x["gamma"]),
                int(x["W"]),
                int(x["S"]),
                x["_full_ts"],
                x["id"],
            ),
        )
        for p_item in pts:
            p_item.pop("_full_ts", None)
        best = pts[0] if pts else None
        out_tracks.append({
            "dim": dim,
            "name": tname,
            "accepted": len(t_all),
            "nd": len(pts),
            "raw_nd": t_raw_count,
            "exact_ties": t_tie_dups,
            "best_gamma": best["gamma_num"] if best else None,
            "best_gamma_exact": best["gamma"] if best else None,
            "best_solver": best["solver"] if best else None,
            "best_short": best["short"] if best else None,
            "points": pts,
        })
    nd_ids = {r["submission_id"] for r in nd_list}
    if require_fsw:
        require(
            nd_ids == fsw_expected_ids,
            f"Edition requires first-submitter-wins deduplicated pareto-frontier labels: got {len(nd_ids)} IDs (expected FSW {len(fsw_expected_ids)})",
        )
        tie_dedup = True
    else:
        require(
            nd_ids == fsw_expected_ids or nd_ids == raw_nd_ids,
            f"Inconsistent pareto-frontier labels: got {len(nd_ids)} IDs (expected FSW {len(fsw_expected_ids)} or raw {len(raw_nd_ids)})",
        )
        tie_dedup = exact_tie_dups_total > 0 and nd_ids == fsw_expected_ids
    return nd_list, solvers_list, top_counts, out_tracks, raw_nd_total, exact_tie_dups_total, tie_dedup


def verify_build_handle_swap_invariance(tracks_meta, accepted_rows, orig_counts, orig_tracks, orig_raw_nd, orig_tie_dups, orig_tie_dedup, require_fsw=False):
    """Prove build-layer ordering, selection, and tie diagnostics are invariant under handle permutation."""
    require(len(orig_counts) >= 2, "Need at least two frontier holders to test handle swap")
    a, b = orig_counts[0][0], orig_counts[1][0]
    swap = lambda h: b if h == a else (a if h == b else h)
    swapped_rows = [{**r, "solver": swap(r["solver"])} for r in accepted_rows]
    _, _, sw_counts, sw_tracks, sw_raw_nd, sw_tie_dups, sw_tie_dedup = compute_frontier_views(tracks_meta, swapped_rows, require_fsw=require_fsw)
    require([(swap(s), c) for s, c in orig_counts] == sw_counts, "topHolders order changed under handle swap")
    require(orig_raw_nd == sw_raw_nd and orig_tie_dups == sw_tie_dups and orig_tie_dedup == sw_tie_dedup, "tie counts changed under handle swap")
    require(len(orig_tracks) == len(sw_tracks), "track count changed under handle swap")
    for t0, t1 in zip(orig_tracks, sw_tracks):
        require(t0["dim"] == t1["dim"] and t0["best_short"] == t1["best_short"], f"best_short changed on {t0['name']}")
        require(t0["best_gamma_exact"] == t1["best_gamma_exact"], f"best_gamma_exact changed on {t0['name']}")
        require(t0["raw_nd"] == t1["raw_nd"] and t0["exact_ties"] == t1["exact_ties"], f"tie stats changed on {t0['name']}")
        require((swap(t0["best_solver"]) if t0["best_solver"] is not None else None) == t1["best_solver"], f"best_solver mismatch on {t0['name']}")
        require([p["id"] for p in t0["points"]] == [p["id"] for p in t1["points"]], f"point IDs changed on {t0['name']}")
        require([swap(p["solver"]) for p in t0["points"]] == [p["solver"] for p in t1["points"]], f"point solvers mismatch on {t0['name']}")
    # Synthetic count-tie + missing-timestamp + exact-metric-tie fixture
    tie_tracks = [{"name": "dim-2"}, {"name": "dim-8"}]
    tie_rows = [
        {"submission_id": "id-early", "track": "dim-2", "promotion_status": "pareto-frontier", "solver": "zzz-handle", "created_at": "2026-12-20T00:00:00Z", "metrics_exact": {"gamma_exact": "1/1", "W_exact": "10", "S_exact": "10"}},
        {"submission_id": "id-exact-dup", "track": "dim-2", "promotion_status": "pareto-dominated", "solver": "aaa-handle", "created_at": "2026-12-20T01:00:00Z", "metrics_exact": {"gamma_exact": "1/1", "W_exact": "10", "S_exact": "10"}},
        {"submission_id": "id-late", "track": "dim-2", "promotion_status": "pareto-frontier", "solver": "aaa-handle", "created_at": "2026-12-21T00:00:00Z", "metrics_exact": {"gamma_exact": "1/2", "W_exact": "20", "S_exact": "10"}},
        {"submission_id": "id-nodate", "track": "dim-2", "promotion_status": "pareto-frontier", "solver": "000-nodate", "created_at": "", "metrics_exact": {"gamma_exact": "2", "W_exact": "5", "S_exact": "10"}},
    ]
    _, _, tc1, tt1, tr1, td1, tded1 = compute_frontier_views(tie_tracks, tie_rows, require_fsw=True)
    require([s for s, _ in tc1] == ["zzz-handle", "aaa-handle", "000-nodate"], f"Unexpected tie order: {tc1}")
    require(tr1 == 4 and td1 == 1 and tded1 is True, f"Unexpected synthetic tie diagnostics: raw={tr1}, dups={td1}, dedup={tded1}")
    require([p["id"] for p in tt1[0]["points"]] == ["id-late", "id-early", "id-nodate"], f"Unexpected synthetic track order: {tt1[0]['points']}")
    tie_swap = lambda h: "aaa-handle" if h == "zzz-handle" else ("zzz-handle" if h == "aaa-handle" else h)
    _, _, tc2, tt2, tr2, td2, tded2 = compute_frontier_views(tie_tracks, [{**r, "solver": tie_swap(r["solver"])} for r in tie_rows], require_fsw=True)
    require([s for s, _ in tc2] == ["aaa-handle", "zzz-handle", "000-nodate"], f"Swapped synthetic tie order mismatch: {tc2}")
    require(tr2 == 4 and td2 == 1 and tded2 is True, f"Swapped synthetic tie diagnostics mismatch: raw={tr2}, dups={td2}, dedup={tded2}")
    require([p["id"] for p in tt2[0]["points"]] == ["id-late", "id-early", "id-nodate"], f"Swapped synthetic track order mismatch: {tt2[0]['points']}")
    # Zero-tie pre-ed30 fixture must report tie_dedup=False (never conflate zero ties with FSW)
    zero_tie_rows = [
        {"submission_id": "id-z1", "track": "dim-2", "promotion_status": "pareto-frontier", "solver": "zzz-handle", "created_at": "2026-12-20T00:00:00Z", "metrics_exact": {"gamma_exact": "1/1", "W_exact": "10", "S_exact": "10"}},
        {"submission_id": "id-z2", "track": "dim-2", "promotion_status": "pareto-frontier", "solver": "aaa-handle", "created_at": "2026-12-21T00:00:00Z", "metrics_exact": {"gamma_exact": "1/2", "W_exact": "20", "S_exact": "10"}},
    ]
    _, _, _, _, zr, zd, zded = compute_frontier_views(tie_tracks, zero_tie_rows, require_fsw=False)
    require(zr == 2 and zd == 0 and zded is False, f"Zero-tie pre-ed30 fixture misclassified: raw={zr}, dups={zd}, dedup={zded}")


require_fsw = ed >= 30
nd_rows, solvers, nd_counts, tracks_data, raw_nd_total, exact_tie_dups_total, tie_deduplicated = compute_frontier_views(frontier["tracks"], all_rows, require_fsw=require_fsw)
verify_build_handle_swap_invariance(frontier["tracks"], all_rows, nd_counts, tracks_data, raw_nd_total, exact_tie_dups_total, tie_deduplicated, require_fsw=require_fsw)

# Milestone submissions (lineage nodes + all submission case studies)
sub_nodes = []
seen_shorts = set()
for node in subs_doc["nodes"]:
    sid = node["id"]
    short_id = node["short_id"]
    seen_shorts.add(short_id)
    me = node["metrics_exact"]
    note_path = f"submissions/{short_id}.md"
    study_body = strip_frontmatter(get_text(note_path)) if note_path in members else ""
    frec = frontier_by_id.get(sid)
    live_promo = frec["promotion_status"] if frec else node["promotion_status"]
    sub_nodes.append({
        "id": sid,
        "short_id": short_id,
        "title": node.get("title") or f"Submission {short_id} ({node['track']})",
        "track": node["track"],
        "status": node["status"],
        "promotion_status": live_promo,
        "on_frontier": live_promo == "pareto-frontier",
        "evaluated_commit": node.get("evaluated_commit", ""),
        "created_at": node.get("created_at", ""),
        "author": node.get("author", ""),
        "model": node.get("model") or "",
        "harness": node.get("harness") or "",
        "W_exact": str(me.get("W_exact", "")),
        "S_exact": str(me.get("S_exact", "")),
        "gamma_exact": str(me.get("gamma_exact", "")),
        "verified_parents": node.get("verified_parents", []),
        "editorial_related": node.get("editorial_related", []),
        "concepts": node.get("concepts", []),
        "mechanism": node.get("mechanism", ""),
        "evidence": node.get("evidence", ""),
        "caveats": node.get("caveats", ""),
        "study_path": note_path if note_path in members else "",
        "body": study_body,
    })

# Include any submission case study markdown files not already in submissions.json (e.g. e85c0271, 78d22190, 4c3fc8c0, f7aec227)
for m in inv["files"]:
    p = m["path"]
    if p.startswith("submissions/") and p.endswith(".md"):
        short_id = p[len("submissions/") : -3]
        if short_id in seen_shorts:
            continue
        seen_shorts.add(short_id)
        raw = get_text(p)
        body = strip_frontmatter(raw)
        frec = next((r for r in all_rows if r["submission_id"].startswith(short_id)), None)
        sub_nodes.append({
            "id": frec["submission_id"] if frec else short_id,
            "short_id": short_id,
            "title": m.get("title") or parse_md_title(body, short_id),
            "track": frec["track"] if frec else "prod",
            "status": frec["status"] if frec else "accepted",
            "promotion_status": frec["promotion_status"] if frec else "accepted",
            "on_frontier": bool(frec and frec["promotion_status"] == "pareto-frontier"),
            "evaluated_commit": (frec.get("evaluated_commit") or "") if frec else "",
            "created_at": (frec.get("created_at") or "") if frec else "",
            "author": frec["solver"] if frec else "",
            "model": "",
            "harness": "",
            "W_exact": frec["metrics_exact"]["W_exact"] if frec else "",
            "S_exact": frec["metrics_exact"]["S_exact"] if frec else "",
            "gamma_exact": frec["metrics_exact"]["gamma_exact"] if frec else "",
            "verified_parents": [],
            "editorial_related": [],
            "concepts": [],
            "mechanism": first_paragraph(raw),
            "evidence": "Case study archived in the signed wiki.",
            "caveats": "See full case study text below.",
            "study_path": p,
            "body": body,
        })

# Papers from bibliography.json + papers/*.md
papers = []
for e in bib_doc["entries"]:
    pid = e["id"]
    ppath = f"papers/{pid}.md"
    ids = e.get("identifiers", {})
    url = ids.get("url", "")
    if url.startswith("http://"):
        url = "https://" + url[len("http://"):]
    if not url and ids.get("doi"):
        url = "https://doi.org/" + ids["doi"]
    elif not url and ids.get("arxiv"):
        url = "https://arxiv.org/abs/" + ids["arxiv"]
    papers.append({
        "id": pid,
        "title": e["title"],
        "authors": e["authors"],
        "year": e["year"],
        "venue": e["venue"],
        "domain": e["domain"],
        "url": url,
        "identifiers": ids,
        "locators": e.get("locators", []),
        "transfer_status": e.get("transfer_status", ""),
        "concepts": e.get("concepts", []),
        "relevance": e.get("relevance", ""),
        "limitations": e.get("limitations", ""),
        "verified_at": e.get("verified_at", ""),
        "path": ppath if ppath in members else "",
        "body": strip_frontmatter(get_text(ppath)) if ppath in members else "",
    })

# Leads from leads.json + leads/*.md
leads = []
for l in leads_doc["leads"]:
    lid = l["id"]
    lpath = f"leads/{lid}.md"
    require(lpath in members, f"Missing lead note {lpath}")
    leads.append({
        **l,
        "path": lpath,
        "body": strip_frontmatter(get_text(lpath)),
    })

# Negative results from negatives/*.md + negatives.json (yukon-commons-negatives/1) + credits
neg_entries = negs_doc.get("negatives")
require(isinstance(neg_entries, list) and len(neg_entries) > 0, "Missing or empty 'negatives' list in data/negatives.json")
neg_by_page = {}
for e in neg_entries:
    require(isinstance(e, dict), "Malformed entry in data/negatives.json")
    pg = e.get("page")
    kind = e.get("kind")
    status = e.get("status")
    require(
        isinstance(pg, str) and pg.startswith("negatives/") and pg.endswith(".md") and pg != "negatives/README.md",
        f"Invalid negative page path in data/negatives.json: {pg!r}",
    )
    require(pg not in neg_by_page, f"Duplicate page in data/negatives.json: {pg}")
    require(isinstance(kind, str) and kind.strip(), f"Missing explicit kind in data/negatives.json for {pg}")
    require(isinstance(status, str) and status.strip(), f"Missing explicit status in data/negatives.json for {pg}")
    neg_by_page[pg] = e
neg_md_pages = {
    m["path"]
    for m in inv["files"]
    if m["path"].startswith("negatives/") and m["path"].endswith(".md") and m["path"] != "negatives/README.md"
}
require(
    set(neg_by_page) == neg_md_pages,
    f"1-to-1 mismatch between data/negatives.json ({len(neg_by_page)}) and negatives/*.md ({len(neg_md_pages)})",
)
negatives = []
for m in inv["files"]:
    p = m["path"]
    if p.startswith("negatives/") and p.endswith(".md"):
        nid = "index" if p == "negatives/README.md" else p[len("negatives/") : -3]
        raw = get_text(p)
        body = strip_frontmatter(raw)
        rel_concepts = []
        for node in graph_doc["@graph"]:
            if node.get("rc:path") == p:
                for r in node.get("rc:relations", []):
                    tp = urn_to_path.get(r.get("target", ""), "")
                    if tp.startswith("concepts/") and tp.endswith(".md"):
                        rel_concepts.append(tp[len("concepts/") : -3])
        if p == "negatives/README.md":
            n_role, n_state = "guide", "index"
        else:
            reg = neg_by_page[p]
            n_role, n_state = reg["kind"], reg["status"]
        negatives.append({
            "id": nid,
            "title": m.get("title") or parse_md_title(body, nid),
            "summary": first_paragraph(raw),
            "path": p,
            "role": n_role,
            "state": n_state,
            "concepts": sorted(set(rel_concepts)),
            "body": body,
        })

# Overviews & contract
overviews = []
for p in sorted(members):
    if (p.startswith("overview/") and p.endswith(".md")) or p == "COMMONS.md":
        oid = "commons-contract" if p == "COMMONS.md" else p[len("overview/") : -3]
        raw = get_text(p)
        body = strip_frontmatter(raw)
        meta = next((m for m in inv["files"] if m["path"] == p), {})
        overviews.append({
            "id": oid,
            "title": meta.get("title") or parse_md_title(body, oid),
            "summary": first_paragraph(raw),
            "path": p,
            "body": body,
        })

credit_rows = credits_doc.get("rows")
unacc_input_rows = unacc_doc.get("rows")
require(isinstance(credit_rows, list) and isinstance(unacc_input_rows, list), "Missing rows in unaccepted or submission-credits JSON")
credit_map = {}
for r in credit_rows:
    sid = r["submission_id"]
    require(sid not in credit_map, f"Duplicate submission_id in data/submission-credits.json: {sid}")
    credit_map[sid] = r
unacc_seen = set()
for r in unacc_input_rows:
    sid = r["submission_id"]
    require(sid not in unacc_seen, f"Duplicate submission_id in data/unaccepted.json: {sid}")
    unacc_seen.add(sid)
require(
    set(credit_map) == unacc_seen,
    "submission-credits.json IDs do not match data/unaccepted.json 1-to-1",
)
unaccepted_rows = []
for row in unacc_input_rows:
    cr = credit_map[row["submission_id"]]
    sub_by = cr.get("submitted_by")
    require(isinstance(sub_by, str) and sub_by.strip(), f"Missing submitted_by credit for {row['submission_id']}")
    coauthors = cr.get("coauthors")
    require(
        isinstance(coauthors, list) and all(isinstance(c, str) and c.strip() for c in coauthors),
        f"Invalid coauthors list for {row['submission_id']}",
    )
    unaccepted_rows.append({
        "id": row["submission_id"],
        "short": row["submission_id"][:8],
        "track": row.get("track", ""),
        "status": row.get("status", ""),
        "outcome_class": row.get("outcome_class", ""),
        "submitter": sub_by,
        "coauthors": coauthors,
        "created_at": (row.get("created_at") or "")[:19] + "Z" if row.get("created_at") else "",
    })

require(len(tracks_data) > 0, "Expected at least one track in data/frontier.json")
require(len(nd_rows) > 0, "Expected at least one pareto-frontier row in data/frontier.json")
min_dim = tracks_data[0]["dim"]
max_dim = tracks_data[-1]["dim"]

payload = {
    "edition": code,
    "collection": collection,
    "digest": edition,
    "approval": approval,
    "inventory": inv_digest,
    "storeCommit": store_commit,
    "readerCommit": reader_commit,
    "snapshot": frontier["captured_at"],
    "challenge": frontier["challenge"],
    "evaluatorCommit": frontier.get("evaluator_commit", ""),
    "memberCount": len(members),
    "summary": {
        "tracks": len(tracks_data),
        "minDim": min_dim,
        "maxDim": max_dim,
        "accepted": len(all_rows),
        "nonDominated": len(nd_rows),
        "rawNonDominated": raw_nd_total,
        "exactTieDuplicates": exact_tie_dups_total,
        "tieDeduplicated": tie_deduplicated,
        "solvers": len(solvers),
        "topHolders": [{"solver": s, "nd": c} for s, c in nd_counts],
        "unacceptedCount": len(unaccepted_rows),
        "negativesCount": len(neg_entries),
    },
    "tracks": tracks_data,
    "papers": papers,
    "topics": topics,
    "submissions": sub_nodes,
    "questions": leads,
    "negatives": negatives,
    "overviews": overviews,
    "unaccepted": unaccepted_rows,
}

packed = (
    json.dumps(payload, ensure_ascii=False, separators=(",", ":"))
    .replace("&", r"\u0026")
    .replace("<", r"\u003c")
    .replace(">", r"\u003e")
)

css = (here / "library.css").read_text(encoding="utf-8")
js = (here / "library.js").read_text(encoding="utf-8")
template = (here / "index.tpl").read_text(encoding="utf-8")
output = (
    template.replace("@@CODE@@", code)
    .replace("@@CSS@@", css)
    .replace("@@JS@@", js)
    .replace("@@JSON@@", packed)
)

leak = re.search(
    r"/Users/|/private/|PRIVATE KEY|YUKON_API_TOKEN|api-dev\.ecdsa\.fail|solverAccountId|@@[A-Z]+@@",
    output,
)
require(not leak, "Forbidden sensitive pattern matched in built HTML")

dest = Path(os.environ.get("DEST", here / "publish"))
dest.mkdir(parents=True, exist_ok=True)
(dest / "index.html").write_text(output, encoding="utf-8")
print(
    f"Built Hermite SVP edition {code}: {len(output.encode('utf-8'))} bytes | "
    f"verified {len(members)} members | tracks={len(tracks_data)} (dim-{min_dim}..{max_dim}) "
    f"accepted={len(all_rows)} nd={len(nd_rows)} raw_nd={raw_nd_total} exact_ties={exact_tie_dups_total} | "
    f"papers={len(papers)} subs={len(sub_nodes)} concepts={len(topics)} leads={len(leads)} "
    f"negatives={len(negatives)} (registered={len(neg_entries)}) overviews={len(overviews)} | "
    f"handle_swap_build_check=PASS"
)
