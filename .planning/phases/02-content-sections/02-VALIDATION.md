---
phase: 2
slug: content-sections
status: draft
nyquist_compliant: false
wave_0_complete: false
created: 2026-03-19
---

# Phase 2 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | Manual browser testing + grep smoke tests |
| **Config file** | none — static HTML site |
| **Quick run command** | `curl -s http://kiran.thebeakers.com \| head -20` |
| **Full suite command** | Manual visual inspection of all sections on desktop + mobile viewport |
| **Estimated runtime** | ~5 seconds (smoke tests) |

---

## Sampling Rate

- **After every task commit:** `grep` smoke tests for content presence
- **After every plan wave:** Full page visual inspection on desktop and mobile viewport
- **Before `/gsd:verify-work`:** All 9 sections populated, Tailwind rebuilt, page loads without console errors
- **Max feedback latency:** 5 seconds

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|-----------|-------------------|-------------|--------|
| 02-xx-01 | TBD | 1 | BIO-01 | smoke | `grep -c "Kiran Boggavarapu" index.html` | N/A | ⬜ pending |
| 02-xx-02 | TBD | 1 | BIO-02 | smoke | `grep -c "University of Hyderabad" index.html` | N/A | ⬜ pending |
| 02-xx-03 | TBD | 1 | BIO-03 | smoke | `grep -c "kinnaa@gmail.com" index.html` | N/A | ⬜ pending |
| 02-xx-04 | TBD | 1 | BIO-04 | smoke | `grep -c "h-index" index.html` | N/A | ⬜ pending |
| 02-xx-05 | TBD | 1 | RES-01 | smoke | `grep -c "Nanocatalysis" index.html` | N/A | ⬜ pending |
| 02-xx-06 | TBD | 1 | RES-02 | smoke | `grep -c "Science" index.html` | N/A | ⬜ pending |
| 02-xx-07 | TBD | 1 | PUB-01 | smoke | `node -e "const d=require('./data/publications.json');console.log(d.length)"` | N/A | ⬜ pending |
| 02-xx-08 | TBD | 1 | EXP-01 | smoke | `grep -c "McNeese" index.html` | N/A | ⬜ pending |
| 02-xx-09 | TBD | 1 | EXP-02 | smoke | `grep -c "Cottrell" index.html` | N/A | ⬜ pending |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*

---

## Wave 0 Requirements

Existing infrastructure covers all phase requirements. No test framework or new tooling needed — this is a static HTML content phase verified by grep presence checks and visual inspection.

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| Bio reads naturally (not raw CV text) | BIO-01 | Content quality is subjective | Read bio section — should flow as web prose, not bullet points |
| Responsive layout of new content | All | Visual layout check | Test 375px, 768px, 1280px viewports — content should reflow |
| Scholar metrics link works | BIO-04 | External URL validation | Click Google Scholar link — should open correct profile |
| Publication year grouping renders | PUB-01 | Visual rendering check | Scroll publications — papers grouped by year, descending |

---

## Validation Sign-Off

- [ ] All tasks have `<automated>` verify or Wave 0 dependencies
- [ ] Sampling continuity: no 3 consecutive tasks without automated verify
- [ ] Wave 0 covers all MISSING references
- [ ] No watch-mode flags
- [ ] Feedback latency < 5s
- [ ] `nyquist_compliant: true` set in frontmatter

**Approval:** pending
