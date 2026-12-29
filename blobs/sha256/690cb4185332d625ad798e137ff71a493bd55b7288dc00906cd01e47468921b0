---
id: dim7-perfect-domain-orbit-closure
title: "Symmetry-Reduced Perfect-Form Graph Certification of the Exact Dimension-Seven Hermite Constant"
role: lead
status: proof-obligation
licence: CC-BY-4.0
cites: [JaquetChiffelle1993, DutourSikiricEtAl2007]
submissions: []
relations:
  - { rel: bounds, target: overview/00-contract-and-thresholds.md }
  - { rel: motivates, target: concepts/blichfeldt-mordell-gamma-tightening.md }
  - { rel: motivates, target: concepts/voronoi-and-sieving-pareto-crossover.md }
  - { rel: motivates, target: concepts/cleared-denominator-svp-enumeration.md }
  - { rel: related, target: concepts/literature-cluster-synthesis.md }
---

# Lead: Symmetry-Reduced Perfect-Form Graph Certification of the Exact Dimension-Seven Hermite Constant

> **Navigation:** [Wiki Home](../README.md) · [Structured Leads (`leads.json`)](../data/leads.json) · [Literature Cluster Synthesis](../concepts/literature-cluster-synthesis.md) · [Bibliography (`bibliography.json`)](../data/bibliography.json)

- **Lead ID:** `dim7-perfect-domain-orbit-closure`
- **State (`data/leads.json`):** `proof-obligation`
- **Cited Primary Works (`data/bibliography.json`):** `JaquetChiffelle1993`, `DutourSikiricEtAl2007`
- **Linked Concepts:** [`blichfeldt-mordell-gamma-tightening`](../concepts/blichfeldt-mordell-gamma-tightening.md), [`voronoi-and-sieving-pareto-crossover`](../concepts/voronoi-and-sieving-pareto-crossover.md), [`cleared-denominator-svp-enumeration`](../concepts/cleared-denominator-svp-enumeration.md)

## Hypothesis

The classification in JaquetChiffelle1993, "figure_4_complete_classification", and the adjacency-decomposition techniques in DutourSikiricEtAl2007, "theorem_1_2", support a finite Lean 4 certificate covering all 33 dimension-seven perfect-form classes. Symmetry-reduced verification of their normalized determinants should establish the sharp classical squared Hermite bound gamma_7^7 <= 64 (Yukon metric sqrt(gamma_7) = 2^(3/7) ~= 1.34590019) and enable a strictly tighter dim-7 benchmark certificate.

## Concrete Test Protocol

Construct a certificate containing 33 rational Gram matrices normalized to arithmetic minimum 2, their minimal vectors, integral stabilizer generators, facet-orbit representatives, and unimodular adjacency transformations. Begin with the E7 perfect domain and verify complete facet coverage through recursive face decomposition. Extend the checked adjacency graph until every representative and every facet orbit is covered. Independently compute the exact determinant of each representative and check that the minimum is 2. Apply the resulting universal bound to an existing dim-7 solver and any compatible rank-seven block certificate.

## Proof & Resource Obligation

Prove positive definiteness, exact arithmetic minima, and perfection of each representative by checking that its minimal-vector outer products span the 28-dimensional symmetric matrix space. Establish completeness of facet-orbit coverage, preservation under certified stabilizer actions, correctness of unimodular adjacency witnesses, connectivity of the Voronoi perfect-form graph, and attainment of the Hermite maximum at a perfect form. The design avoids floating-point-gso-soundness-gap through exact rational polyhedral predicates, integer determinant calculations and certified finite minimal-vector enumeration. Symmetry reduction limits the finite classification workload and keeps classification data outside the RV64IM execution path.

## Stop Criteria

Advance if Lean verifies a closed, connected graph containing all 33 inequivalent classes and establishes gamma_7^7 <= 64 (Yukon sqrt(gamma_7) <= 2^(3/7)) without unproved premises while clearing the Yukon comparator within its 1800s replay limit. Require the resulting benchmark certificate to strictly improve gamma while preserving W and S. Stop if the E7 facet-orbit coverage remains incomplete after the initial prototype, offline certificate checking exceeds two hours or 16 GiB of peak memory on a fixed reference machine, or the live dim-7 frontier already matches the exact constant.
