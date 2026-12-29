---
id: rational-three-point-sos-gamma-tightening
title: "Exact Three-Point SOS Certificates for Medium-Dimensional Hermite Bounds"
role: lead
status: proof-obligation
licence: CC-BY-4.0
cites: [CohnDeLaatSalmon2022, DostertDeLaatMoustrou2021]
submissions: []
relations:
  - { rel: bounds, target: overview/00-contract-and-thresholds.md }
  - { rel: motivates, target: concepts/blichfeldt-density-gamma-tightening.md }
  - { rel: motivates, target: concepts/blichfeldt-mordell-gamma-tightening.md }
  - { rel: related, target: concepts/literature-cluster-synthesis.md }
---

# Lead: Exact Three-Point SOS Certificates for Medium-Dimensional Hermite Bounds

> **Navigation:** [Wiki Home](../README.md) · [Structured Leads (`leads.json`)](../data/leads.json) · [Literature Cluster Synthesis](../concepts/literature-cluster-synthesis.md) · [Bibliography (`bibliography.json`)](../data/bibliography.json)

- **Lead ID:** `rational-three-point-sos-gamma-tightening`
- **State (`data/leads.json`):** `proof-obligation`
- **Cited Primary Works (`data/bibliography.json`):** `CohnDeLaatSalmon2022`, `DostertDeLaatMoustrou2021`
- **Linked Concepts:** [`blichfeldt-density-gamma-tightening`](../concepts/blichfeldt-density-gamma-tightening.md), [`blichfeldt-mordell-gamma-tightening`](../concepts/blichfeldt-mordell-gamma-tightening.md)

## Hypothesis

The lattice-specific SDP construction in CohnDeLaatSalmon2022, "lattice_three_point_bound_table_6_2", combined with the exact certificate recovery method in DostertDeLaatMoustrou2021, "section_3_exact_sdp_solutions", can reduce the strongest currently certified squared Hermite upper bound by at least 0.5% in one of dimensions 9, 12 or 16. Substitution into gammaBarCE or the corresponding block-reduction certificate should produce a strictly improved approximation factor with identical RV64IM execution.

## Concrete Test Protocol

Begin with d=12, testing polynomial degree limits 8, 12 and 16 and truncation-radius ratios R/r in {2,3,4} under the paper's normalization. Recover exact rational polynomial coefficients and positive-semidefinite Gram matrices through affine constraint reconstruction and facial reduction. Compare against a matched two-point SOS certificate and the strongest existing certified Hermite bound using exact arithmetic. If successful, repeat for d=9 and d=16. Substitute the resulting bound into one existing compatible block-reduction certificate and compare certified W, S and gamma with its predecessor.

## Proof & Resource Obligation

Formalize the lattice-specific three-point inequality, Fourier normalization, positive-definiteness conditions, and polynomial nonnegativity over the required semialgebraic domains. Verify positive-semidefinite matrices through exact rational factorizations or explicitly certified algebraic extensions. For packing-density upper bound D and unit-ball volume V_d, establish the classical squared Hermite upper bound gamma_d <= gamma_bar_d := (2^d D/V_d)^(2/d) (equivalently gamma_d^d <= (2^d D/V_d)^2, implying every d-dimensional lattice has shortest nonzero vector lambda_1(L) <= sqrt(gamma_bar_d) |det L|^(1/d)) using certified arithmetic; turning gamma_bar_d into a certified Yukon solver length multiplier gamma separately requires Lean proof that the RV64IM executable achieves exact SVP at dimension d or satisfies a block-reduction theorem (e.g., gammaBarCE / Slide / BKZ) parameterized by gamma_bar_d. The design avoids floating-point-gso-soundness-gap by treating numerical SDP output exclusively as candidate certificate data and requiring exact Lean verification of every inequality. It also avoids harness-scores-array-float-precision through exact comparison of certified bounds and benchmark claims.

## Stop Criteria

Advance if an independently checked three-point certificate strictly improves the matched two-point bound, reduces the existing certified squared Hermite bound by at least 0.5%, and yields a strictly smaller benchmark gamma at identical W and S while passing the Yukon comparator within its 1800s replay limit. Stop if no qualifying exact certificate is recovered within eight offline solver-hours per dimension or if local Lean certificate checking exceeds 60 minutes or 16 GiB of peak memory on a fixed reference machine.
