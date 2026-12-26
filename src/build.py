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
assert len(sig_paths) == 1, f"Expected 1 approval statement for {approval}, got {sig_paths}"
approval_stmt = json.loads(at(store, sig_paths[0]))
signed_members = approval_stmt["body"]["contents"]["members"]

inv_bytes = at(wiki, "inventory.json")
inv_digest = "sha256:" + hashlib.sha256(inv_bytes).hexdigest()
assert inv_digest == inv_tag, f"Inventory digest mismatch: {inv_digest} != {inv_tag}"
assert at(store, "blobs/sha256/" + inv_digest[7:]) == inv_bytes
inv = json.loads(inv_bytes)
assert inv["collection"] == collection

members = {m["path"]: m["content"] for m in inv["files"]}
members["inventory.json"] = inv_digest
want = Counter([(m["role"], m["content"]) for m in inv["files"]] + [("inventory", inv_digest)])
have = Counter((m["role"], m["content"]) for m in signed_members)
assert len(members) == len(inv["files"]) + 1 == len(signed_members)
assert want == have, "Signed approval members differ from inventory.json"


def verified_bytes(path):
    b = at(wiki, path)
    digest = "sha256:" + hashlib.sha256(b).hexdigest()
    assert digest == members[path], f"Hash mismatch for {path}"
    assert at(store, "blobs/sha256/" + digest[7:]) == b, f"Store/wiki mismatch for {path}"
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

# Live 223-track frontier summary & non-dominated points per track
all_rows = frontier["accepted_submissions"]
frontier_by_id = {x["submission_id"]: x for x in all_rows}


def compute_frontier_views(tracks_meta, accepted_rows):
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

    by_track_nd = defaultdict(list)
    by_track_acc = Counter(r["track"] for r in accepted_rows)
    for r in nd_list:
        gn, gd = map(int, r["metrics_exact"]["gamma_exact"].split("/"))
        g_val = float(Fraction(gn, gd))
        w_int = int(r["metrics_exact"]["W_exact"])
        s_int = int(r["metrics_exact"]["S_exact"])
        by_track_nd[r["track"]].append({
            "id": r["submission_id"],
            "short": r["submission_id"][:8],
            "solver": r["solver"],
            "W": r["metrics_exact"]["W_exact"],
            "S": r["metrics_exact"]["S_exact"],
            "gamma": r["metrics_exact"]["gamma_exact"],
            "gamma_num": round(g_val, 6),
            "logW": round(math.log10(max(w_int, 1)), 4),
            "logS": round(math.log10(max(s_int, 1)), 4),
            "logG": round(math.log10(max(g_val, 1e-12)), 6),
            "eval_ref": (r.get("evaluation_source_ref") or "")[:8],
            "created_at": (r.get("created_at") or "")[:19] + "Z",
        })

    out_tracks = []
    for t in sorted(tracks_meta, key=lambda x: int(x["name"].split("-")[1])):
        tname = t["name"]
        dim = int(tname.split("-")[1])
        pts = sorted(
            by_track_nd.get(tname, []),
            key=lambda x: (Fraction(*map(int, x["gamma"].split("/"))), int(x["W"]), int(x["S"]), x["id"]),
        )
        best = pts[0] if pts else None
        out_tracks.append({
            "dim": dim,
            "name": tname,
            "accepted": by_track_acc.get(tname, 0),
            "nd": len(pts),
            "best_gamma": best["gamma_num"] if best else None,
            "best_gamma_exact": best["gamma"] if best else None,
            "best_solver": best["solver"] if best else None,
            "best_short": best["short"] if best else None,
            "points": pts,
        })
    return nd_list, solvers_list, top_counts, out_tracks


def verify_build_handle_swap_invariance(tracks_meta, accepted_rows, orig_counts, orig_tracks):
    """Prove build-layer ordering and selection are invariant under handle permutation."""
    assert len(orig_counts) >= 2, "Need at least two frontier holders to test handle swap"
    a, b = orig_counts[0][0], orig_counts[1][0]
    swap = lambda h: b if h == a else (a if h == b else h)
    swapped_rows = [{**r, "solver": swap(r["solver"])} for r in accepted_rows]
    _, _, sw_counts, sw_tracks = compute_frontier_views(tracks_meta, swapped_rows)
    assert [(swap(s), c) for s, c in orig_counts] == sw_counts, "topHolders order changed under handle swap"
    assert len(orig_tracks) == len(sw_tracks)
    for t0, t1 in zip(orig_tracks, sw_tracks):
        assert t0["dim"] == t1["dim"] and t0["best_short"] == t1["best_short"]
        assert t0["best_gamma_exact"] == t1["best_gamma_exact"]
        assert (swap(t0["best_solver"]) if t0["best_solver"] is not None else None) == t1["best_solver"]
        assert [p["id"] for p in t0["points"]] == [p["id"] for p in t1["points"]]
        assert [swap(p["solver"]) for p in t0["points"]] == [p["solver"] for p in t1["points"]]
    # Synthetic count-tie + missing-timestamp tie-break check
    tie_tracks = [{"name": "dim-2"}, {"name": "dim-8"}]
    tie_rows = [
        {"submission_id": "id-early", "track": "dim-2", "promotion_status": "pareto-frontier", "solver": "zzz-handle", "created_at": "2026-12-20T00:00:00Z", "metrics_exact": {"gamma_exact": "1/1", "W_exact": "10", "S_exact": "10"}},
        {"submission_id": "id-late", "track": "dim-2", "promotion_status": "pareto-frontier", "solver": "aaa-handle", "created_at": "2026-12-21T00:00:00Z", "metrics_exact": {"gamma_exact": "1/1", "W_exact": "20", "S_exact": "10"}},
        {"submission_id": "id-nodate", "track": "dim-2", "promotion_status": "pareto-frontier", "solver": "000-nodate", "created_at": "", "metrics_exact": {"gamma_exact": "2/1", "W_exact": "30", "S_exact": "10"}},
    ]
    _, _, tc1, tt1 = compute_frontier_views(tie_tracks, tie_rows)
    assert [s for s, _ in tc1] == ["zzz-handle", "aaa-handle", "000-nodate"], tc1
    assert [p["id"] for p in tt1[0]["points"]] == ["id-early", "id-late", "id-nodate"]
    tie_swap = lambda h: "aaa-handle" if h == "zzz-handle" else ("zzz-handle" if h == "aaa-handle" else h)
    _, _, tc2, tt2 = compute_frontier_views(tie_tracks, [{**r, "solver": tie_swap(r["solver"])} for r in tie_rows])
    assert [s for s, _ in tc2] == ["aaa-handle", "zzz-handle", "000-nodate"], tc2
    assert [p["id"] for p in tt2[0]["points"]] == ["id-early", "id-late", "id-nodate"]


nd_rows, solvers, nd_counts, tracks_data = compute_frontier_views(frontier["tracks"], all_rows)
verify_build_handle_swap_invariance(frontier["tracks"], all_rows, nd_counts, tracks_data)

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
    assert lpath in members, f"Missing lead note {lpath}"
    leads.append({
        **l,
        "path": lpath,
        "body": strip_frontmatter(get_text(lpath)),
    })

# Negative results from negatives/*.md + negatives.json + credits
neg_by_page = {e.get("page"): e for e in negs_doc.get("entries", []) if e.get("page")}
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
        reg = neg_by_page.get(p, {})
        negatives.append({
            "id": nid,
            "title": m.get("title") or parse_md_title(body, nid),
            "summary": first_paragraph(raw),
            "path": p,
            "role": "guide" if p == "negatives/README.md" else reg.get("source_kind", "hub-measured"),
            "state": reg.get("state", "refuted-negative"),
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

credit_map = {r["submission_id"]: r for r in credits_doc.get("rows", [])}
unaccepted_rows = []
for row in unacc_doc.get("rows", []):
    cr = credit_map.get(row["submission_id"], {})
    unaccepted_rows.append({
        "id": row["submission_id"],
        "short": row["submission_id"][:8],
        "track": row.get("track", ""),
        "status": row.get("status", ""),
        "outcome_class": row.get("outcome_class", ""),
        "submitter": cr.get("submitter") or "",
        "coauthors": cr.get("coauthors") or [],
        "created_at": (row.get("created_at") or "")[:19] + "Z",
    })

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
        "accepted": len(all_rows),
        "nonDominated": len(nd_rows),
        "solvers": len(solvers),
        "topHolders": [{"solver": s, "nd": c} for s, c in nd_counts],
        "unacceptedCount": len(unaccepted_rows),
        "negativesCount": len(negs_doc.get("entries", [])),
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
assert not leak, f"Leaked forbidden token in built HTML: {leak.group(0)}"

dest = Path(os.environ.get("DEST", here / "publish"))
dest.mkdir(parents=True, exist_ok=True)
(dest / "index.html").write_text(output, encoding="utf-8")
print(
    f"Built Hermite SVP edition {code}: {len(output.encode('utf-8'))} bytes | "
    f"verified {len(members)} members | tracks={len(tracks_data)} accepted={len(all_rows)} nd={len(nd_rows)} | "
    f"papers={len(papers)} subs={len(sub_nodes)} concepts={len(topics)} leads={len(leads)} negatives={len(negatives)} overviews={len(overviews)} | "
    f"handle_swap_build_check=PASS"
)
