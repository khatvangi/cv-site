---
phase: 3
slug: visual-design-launch
status: draft
nyquist_compliant: false
wave_0_complete: false
created: 2026-03-19
---

# Phase 3 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | Manual validation + grep smoke tests |
| **Config file** | none — static HTML site |
| **Quick run command** | `npx @tailwindcss/cli -i src/input.css -o dist/output.css --minify && echo "CSS build OK"` |
| **Full suite command** | Tailwind build + grep checks for meta tags + visual inspection |
| **Estimated runtime** | ~5 seconds |

---

## Sampling Rate

- **After every task commit:** `npx @tailwindcss/cli -i src/input.css -o dist/output.css --minify`
- **After every plan wave:** Visual inspection + grep checks for meta tags
- **Before `/gsd:verify-work`:** All smoke checks pass + visual review confirms science aesthetic
- **Max feedback latency:** 5 seconds

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|-----------|-------------------|-------------|--------|
| 03-xx-01 | TBD | 1 | DES-02 | manual | Visual inspection for molecular/cluster CSS patterns | N/A | ⬜ pending |
| 03-xx-02 | TBD | 1 | DES-02 | smoke | `grep -c "fonts.googleapis.com" index.html` | N/A | ⬜ pending |
| 03-xx-03 | TBD | 1 | DES-03 | smoke | `grep -c "application/ld+json" index.html` | N/A | ⬜ pending |
| 03-xx-04 | TBD | 1 | DES-03 | smoke | `grep -c "og:title" index.html` | N/A | ⬜ pending |
| 03-xx-05 | TBD | 1 | DES-03 | smoke | `grep -c 'rel="canonical"' index.html` | N/A | ⬜ pending |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*

---

## Wave 0 Requirements

Existing infrastructure covers all phase requirements. No test framework needed — static HTML site verified by CSS build success, grep presence checks, and visual inspection.

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| Science-themed visual design | DES-02 | Creative/aesthetic judgment | Review page — molecular patterns, teal/blue palette, not generic template |
| Typography distinctive | DES-02 | Visual quality check | Verify Crimson Pro + IBM Plex Sans (or chosen pair) renders correctly |
| Mobile performance | DES-02 | Requires real device/Lighthouse | Run Lighthouse audit, check page load time |
| OG image renders correctly | DES-03 | Social preview rendering | Test URL in opengraph.xyz or Twitter card validator |

---

## Validation Sign-Off

- [ ] All tasks have `<automated>` verify or Wave 0 dependencies
- [ ] Sampling continuity: no 3 consecutive tasks without automated verify
- [ ] Wave 0 covers all MISSING references
- [ ] No watch-mode flags
- [ ] Feedback latency < 5s
- [ ] `nyquist_compliant: true` set in frontmatter

**Approval:** pending
