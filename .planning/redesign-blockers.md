# Homepage redesign — blockers and verifications needed

Generated during the homepage redesign run on 2026-05-25.
These items did NOT block the build — defaults were chosen per spec, but
need user verification before going live.

## 1. Grant funders discrepancy

**Spec section 5 (accent strip)** says:
> Active grants from Samsung, Sloan Foundation, and the Louisiana Board of Regents

**Existing `about.html` sidebar** says:
> TASC ($700K), BoR-RCS ($90K), Cottrell College ($44K), FWO Fellowship (Belgium), Endowed Professorships (×5)

These do not overlap (except LA Board of Regents ≈ "BoR-RCS"). I used the spec's
text in the accent strip of `index.html` verbatim, and the sidebar's text in the
new `about.html` leadership paragraph (TASC, BoR-RCS, Cottrell College, FWO).

**Action needed:** confirm whether Samsung and Sloan are real active grants, OR
which list is correct for "active". If Samsung/Sloan are not actually awarded
yet (the teaching.html spec calls a Sloan grant "in development"), the accent
strip on the homepage will overstate active funding.

The teaching.html also says "A grant proposal for STEM graduate pathways is in
development with the Sloan Foundation" — consistent with "in development" rather
than "active."

## 2. Course list assumption in `teaching.html`

The spec mentioned "CHEM 102, CHEM 391, etc." as examples, with an instruction
to pull real courses from RateMyProfessors or the McNeese directory. I had no
access to either at write time, so I used the spec's example numbers
(CHEM 102 — General Chemistry II; CHEM 391 — Physical Chemistry/advanced
undergraduate) plus generic "Graduate seminar" and "Independent study" entries.

**Action needed:** confirm or replace the course list with the actual semester's
teaching load and the right course titles.

## 3. ResearchGate URL not provided

`contact.html` spec listed ResearchGate as one of the external profiles. I omitted
it because no URL was provided. Google Scholar, ORCID, GitHub, PhilPeople, and
ayamatma.com are included.

**Action needed:** if a ResearchGate profile exists and should be listed, send the
URL and I'll add it.

## 4. Old area pages still have 3-item nav

The 12 existing area pages (`structural-chemistry.html`, `clusters.html`,
`conceptual-social.html`, `cultural-criticism.html`, `epistemics.html`,
`methods.html`, `natural-systems.html`, `pedagogy.html`, `proteins.html`,
`ai-methods.html`, `telugu.html`, `vedanta.html`) still ship the old 3-item nav
(Home / About / Publications). The 4 new stubs and 3 new pages use the new
8-item nav.

**Action needed:** none for shipping, but a small follow-up edit pass should
update those navs for consistency. Quick `sed` or per-file edit.

## 5. `publications.html` nav unchanged

Same situation as #4 — publications.html still has the old 3-item nav.

## 6. About page Research Architecture text now stale

`about.html` retains the line "Eight research dimensions organized in three bands"
and a figure (`figure-dimensions.svg`) describing the old grouping. The new
homepage uses 9 areas in 4 tiers. I did not change this section — out of spec
scope. Either update the prose + regenerate the figure, or drop the figure.

## 7. Git branch and pre-commit skipped

Spec section 0.3 asked to commit in-flight work and create branch
`homepage-redesign-protein-hero`. I snapshotted `index.html` to
`_original/index.pre-redesign.html` per the spec, but did not:

- commit the existing uncommitted state (many untracked files unrelated to the
  redesign existed before this run — `files(2).zip`, `madeline-full.png`,
  `Copy of index.html`, etc.)
- create a working branch

Reason: project's CLAUDE.md is strict about not committing without explicit
permission, and the untracked-file mess looked like it needed user judgment
before being committed wholesale. The snapshot is on disk; rolling back is
`cp _original/index.pre-redesign.html index.html`.

**Action needed:** user decides on commits and branching.

## 8. 3Dmol PDB fetch over the network

The carbonic anhydrase (1CA2) PDB fetch happens at page load via
`https://files.rcsb.org/`. If the user's deployment has no outbound network or
the PDB site is down at load time, the hero text column renders normally with
an empty right column (no broken-image placeholder — acceptable per spec). If a
fully offline build is needed later, bundle the 1CA2.pdb file locally and
swap the `$3Dmol.download()` call for a local fetch.
