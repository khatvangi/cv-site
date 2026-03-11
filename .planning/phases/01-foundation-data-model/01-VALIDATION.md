---
phase: 1
slug: foundation-data-model
status: draft
nyquist_compliant: false
wave_0_complete: false
created: 2026-03-10
---

# Phase 1 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | Manual browser testing + curl + node assertions |
| **Config file** | none — static site, no test runner |
| **Quick run command** | `curl -s -o /dev/null -w "%{http_code}" http://localhost:80 --header "Host: kiran.thebeakers.com"` |
| **Full suite command** | Manual checklist (responsive test, anchors scroll, JSON validates) |
| **Estimated runtime** | ~5 seconds |

---

## Sampling Rate

- **After every task commit:** `curl -s http://localhost:80 --header "Host: kiran.thebeakers.com" | head -5` (verify page loads)
- **After every plan wave:** Full manual checklist: responsive test, all anchors scroll, JSON validates
- **Before `/gsd:verify-work`:** All 5 success criteria verified
- **Max feedback latency:** 5 seconds

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|-----------|-------------------|-------------|--------|
| 01-01-01 | 01 | 1 | DES-04 | smoke | `curl -s -o /dev/null -w "%{http_code}" https://kiran.thebeakers.com` | N/A | ⬜ pending |
| 01-01-02 | 01 | 1 | DES-01 | manual | Browser dev tools responsive mode | N/A | ⬜ pending |
| 01-02-01 | 02 | 1 | PUB-02 | unit-like | `node -e "const p=require('./data/publications.json'); console.assert(p.length===77, 'Expected 77, got '+p.length)"` | ❌ W0 | ⬜ pending |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*

---

## Wave 0 Requirements

- [ ] `data/publications.json` — must contain exactly 77 entries with required fields
- [ ] Validate JSON script: `node -e "const p=require('./data/publications.json'); const fields=['title','authors','journal','year']; p.forEach((e,i)=>fields.forEach(f=>console.assert(e[f],\`Paper ${i+1} missing ${f}\`))); console.assert(p.length===77, 'Expected 77, got '+p.length); console.log('OK')"` — verify count and required field presence
- [ ] Apache config + tunnel config — must be deployed before site is accessible

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| Responsive layout | DES-01 | Visual layout check needs human eye | Open in Chrome DevTools, test 375px, 768px, 1280px viewports |
| Section anchor scrolling | DES-01 | Smooth scroll UX is visual | Click each nav link, verify smooth scroll to correct section |
| Science aesthetic patterns | DES-01 | Visual design quality is subjective | Verify CSS molecular patterns render, colors match teal/blue palette |

---

## Validation Sign-Off

- [ ] All tasks have `<automated>` verify or Wave 0 dependencies
- [ ] Sampling continuity: no 3 consecutive tasks without automated verify
- [ ] Wave 0 covers all MISSING references
- [ ] No watch-mode flags
- [ ] Feedback latency < 5s
- [ ] `nyquist_compliant: true` set in frontmatter

**Approval:** pending
