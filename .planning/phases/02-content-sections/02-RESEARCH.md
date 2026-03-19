# Phase 2: Content Sections - Research

**Researched:** 2026-03-19
**Domain:** Static HTML content authoring with Tailwind CSS, vanilla JS, academic CV data
**Confidence:** HIGH

## Summary

Phase 2 fills the placeholder sections in `index.html` with real content from Kiran's CV PDF. The existing foundation from Phase 1 provides: a responsive single-page HTML skeleton with 6 section anchors (research, publications, experience, awards, education, contact), a working publications JSON + rendering script (`js/publications.js`), Tailwind v4 with oklch teal palette, and Crimson Pro + IBM Plex Sans fonts. All Phase 2 work is content authoring -- no new frameworks, no build changes, no infrastructure.

The CV PDF (11 pages) contains all source content. Key data points have been extracted and catalogued below. The publications rendering already works (fetches `data/publications.json`, groups by year, bolds Kiran's name). Phase 2 needs to: write web-adapted bio text, populate education/credentials, add career timeline, list research interests + highlights, display awards/grants, show Scholar metrics, and add contact info. All content goes directly into `index.html` as static HTML with Tailwind utility classes.

**Primary recommendation:** Write all content directly as static HTML in `index.html` sections. No additional data files or JS needed except for publications (already done). Content should be adapted for web reading -- concise paragraphs, not raw CV bullet dumps.

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|-----------------|
| BIO-01 | Professional bio adapted for web | CV page 1 summary paragraph provides source; needs rewriting for web tone |
| BIO-02 | Education & credentials (PhD, MSc, BSc, leadership training) | CV page 1 "Education and Credentials" section -- 4 entries with institutions |
| BIO-03 | Contact information (email, location) | CV header: kinnaa@gmail.com, Lake Charles, Louisiana |
| BIO-04 | Google Scholar citation metrics (h-index 39, 14K citations) | CV page 3 shows metrics table; Scholar profile URL needs confirmation |
| RES-01 | Research interests browsable | CV page 3: nanocatalysis, hydrogen storage, green chemistry, clusters |
| RES-02 | Research highlights and notable contributions | CV page 3: publications in Science, PNAS, PRL, Nature Materials, etc. |
| PUB-01 | All 77 publications with proper academic formatting | Already built in Phase 1 (publications.js + publications.json); needs year grouping verification |
| EXP-01 | Career timeline | CV pages 1-2: McNeese 2008-present, VCU 2005-2008, PNNL 2002-2005 |
| EXP-02 | Awards & grants | CV page 9: Cottrell Award, BoR-RCS, endowed professorships, TASC grant, etc. |
</phase_requirements>

## Standard Stack

### Core (already in place from Phase 1)
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| Tailwind CSS | v4.2.1 | Utility-first CSS | Already configured with @theme, oklch palette |
| @tailwindcss/cli | v4.2.1 | Build pipeline | `npx @tailwindcss/cli -i src/input.css -o dist/output.css` |

### Supporting
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| Google Fonts | - | Crimson Pro + IBM Plex Sans | Already loaded in index.html |

### No New Dependencies Needed

Phase 2 is pure content work. No new npm packages, no new JS libraries, no new build tools.

## Architecture Patterns

### Existing Project Structure (unchanged)
```
cv-site/
├── index.html              # single-page site (edit this)
├── src/input.css           # Tailwind source with @theme
├── dist/output.css         # compiled CSS
├── js/
│   ├── main.js             # nav behavior, intersection observer
│   └── publications.js     # fetches JSON, renders publications
├── data/
│   └── publications.json   # 77 papers structured data
└── assets/
    └── placeholder.svg     # KB initials avatar
```

### Pattern 1: Static Content in HTML Sections
**What:** Write content directly in `index.html` section elements. Each section already has an `id`, heading, and container `div` with `max-w-5xl mx-auto px-4`.
**When to use:** All sections except publications (which renders from JS).
**Example:**
```html
<!-- existing section skeleton -->
<section id="education" class="relative py-16 md:py-20 bg-white">
  <div class="relative z-10 max-w-5xl mx-auto px-4">
    <h2 class="font-heading text-3xl md:text-4xl font-bold text-primary-800 mb-6">Education</h2>
    <!-- replace placeholder <p> with actual content -->
    <div class="space-y-6">
      <div>
        <h3 class="font-heading text-lg font-bold text-primary-700">Doctor of Philosophy (PhD) in Computational Chemistry</h3>
        <p class="text-primary-600 font-light">University of Hyderabad, India</p>
      </div>
    </div>
  </div>
</section>
```

### Pattern 2: Tailwind Utility Classes for Content Layout
**What:** Use existing Tailwind theme tokens for consistent styling. Key classes established in Phase 1:
- Headings: `font-heading text-3xl md:text-4xl font-bold text-primary-800`
- Body text: `text-primary-600 font-light`
- Containers: `max-w-5xl mx-auto px-4`
- Section spacing: `py-16 md:py-20`
- Alternating backgrounds: `bg-white` / `bg-cream`
- Decorative backgrounds: `molecular-bg`, `hex-grid-bg`, `orbital-glow`

### Pattern 3: Timeline Layout for Career Experience
**What:** Use a vertical timeline with Tailwind's border-l utility for career progression.
**When to use:** EXP-01 career timeline section.
**Example:**
```html
<div class="border-l-2 border-primary-200 pl-6 space-y-8">
  <div class="relative">
    <div class="absolute -left-[calc(1.5rem+5px)] top-1 w-3 h-3 rounded-full bg-primary-500"></div>
    <h3 class="font-heading text-lg font-bold text-primary-700">McNeese State University</h3>
    <p class="text-sm text-primary-400">2008 - Present</p>
    <p class="text-primary-600 font-light mt-2">Professor of Chemistry and Physics (2020-present)</p>
  </div>
</div>
```

### Anti-Patterns to Avoid
- **Dumping raw CV text:** The bio and descriptions need to be rewritten for web reading -- concise, scannable, not walls of text
- **Creating new JS rendering for simple content:** Only publications warrant JS rendering (already done). Education, awards, etc. are static -- write them as HTML
- **Adding new data JSON files:** Awards, education, experience are small static lists -- HTML is simpler and more maintainable than JSON + renderer for content that changes rarely
- **Phone number inclusion:** CV contains phone number (337.499.7946) -- requirements say email and location only, and References section is out of scope due to private contact info

## Content Extraction from CV

### Bio (BIO-01) -- Source: CV Page 1
Raw CV summary (needs web adaptation):
> "Accomplished, goal-oriented professional with expertise in multiple facets of teaching, research, and administration. Effective leader, managing departmental functions, recruiting diverse qualified faculty, supporting students, and promoting departmental goals to University colleagues. Prolific author, with over 70 peer-reviewed publications and extensive list of research presentations. Motivating teacher, continually seeking to improve instructional content and delivery to optimize student learning."

**Web adaptation notes:** Update "over 70" to "77" publications. Add citation count (14,000+). Make it third-person for a professional website (or keep first-person if preferred -- user choice). Emphasize computational chemistry / nanocatalysis focus. Keep to 2-3 short paragraphs.

### Education (BIO-02) -- Source: CV Page 1
| Degree | Field | Institution | Location | Notes |
|--------|-------|-------------|----------|-------|
| Master's in Management and Leadership | (2024-) | Western Governors University | UT, USA | Leadership training |
| National Conference of Academic Deans | - | 75th Annual Conference | University of Central Arkansas, Conway | Leadership training |
| PhD | Computational Chemistry | University of Hyderabad | Hyderabad, India | Thesis: "Theoretical Studies on Aromaticity and the Electronic Structure of Metal-Silicon Multiple Bonding" |
| MSc | Chemistry | University of Hyderabad | Hyderabad, India | |
| BSc | Chemistry | Osmania University | Hyderabad, India | |

### Contact (BIO-03) -- Source: CV Page 1
- Email: kinnaa@gmail.com
- Location: Lake Charles, Louisiana
- Institution: McNeese State University, Department of Chemistry and Physics
- **Note:** Phone number (337.499.7946) exists in CV but requirements specify email and location only

### Google Scholar Metrics (BIO-04) -- Source: CV Page 3
| Metric | All Time | Since 2019 |
|--------|----------|-----------|
| Citations | 13,980 | 3,715 |
| h-index | 39 | 22 |
| i10-index | 67 | 42 |

**Blocker noted in STATE.md:** "Google Scholar profile URL needs confirmation." The Scholar profile URL is not in the CV. Planner should either: (a) use a placeholder URL with `https://scholar.google.com/citations?user=XXXX` pattern, or (b) ask user for the actual URL. The metrics display should work regardless.

### Research Interests (RES-01) -- Source: CV Page 3
1. Nanocatalysis with special emphasis on gold and gold-metal alloy nanoparticles
2. Hydrogen Storage
3. Green Chemistry
4. Structure and reactivity of clusters and cluster-assembled materials

### Research Highlights (RES-02) -- Source: CV Pages 3, 6-7
- Publications in top journals: Science (2x), PNAS, Physical Review Letters, Nature Materials, J. Am. Chem. Soc., Angewandte Chemie
- 13,980+ total citations, h-index 39
- Nature Highlights feature (Vol. 483, Nov 2005) on d-orbital aromaticity
- C&E News full-length article (Vol. 82, March 2004)
- physicsworld.com coverage on aluminum hydrides work
- Editor's Choice award (JCP 2012, (PbS)32 baby crystal paper)
- VIP Paper designation (Angew. Chem. 2004, SiAu4 Aurosilane)
- Book edited: "Clusters: Structure, Bonding, and Reactivity" (Springer Verlag, 2017)

### Career Timeline (EXP-01) -- Source: CV Pages 1-2
| Institution | Location | Years | Roles |
|-------------|----------|-------|-------|
| McNeese State University | Lake Charles, LA | 2008 - Present | Professor (2020-present), Dept. Chair (2015-2020), Associate Prof. (2015-2020), Assistant Prof. (2008-2015) |
| Virginia Commonwealth University | Richmond, VA | 2005 - 2008 | Visiting Asst. Prof. Physics (2006-2008), Research Asst. Prof. (2005-2006) |
| PNNL & Washington State University | Pullman, WA | 2002 - 2005 | Postdoctoral Associate |

### Awards & Grants (EXP-02) -- Source: CV Page 9
**Major Awards:**
- Cottrell College Science Award, Research Corporation -- $44,000 (2008-2010) -- "only faculty member in department to receive"
- BoR-RCS Award on PbS-Babycrystals -- $90,000 (2012-2015) -- "only faculty to achieve"
- Outstanding Performance Award, PNNL (2004)
- FWO Post-Doctoral Fellowship, Belgium (2000-2001)
- Senior and Junior Research Fellowship, CSIR, India

**Major Grants:**
- TASC multi-year grant for Instrumentation -- $700,000
- Secured external grants ~$150,000 for research and education
- Procured ~$800K for instrumentation upgrades (as Dept. Chair)

**Honors:**
- Endowed Professorships in Science (2008, 2009, 2011, 2012, 2013)
- Shearman Research Fund (2008)
- Travel Grants for Emerging Faculty, Board of Regents, Louisiana (2010-2012)

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Publication rendering | New JS renderer | Existing `js/publications.js` | Already handles year grouping, author bolding, badges |
| CSS framework | Custom CSS | Tailwind v4 utilities | Already configured with theme tokens |
| Responsive layout | Media query CSS | Tailwind responsive prefixes (md:, lg:) | Consistent with Phase 1 approach |
| Icon system | SVG icon library | Inline SVG or Unicode characters | Only need 3-4 simple icons (email, location, external link) -- no library needed |

**Key insight:** This phase is content authoring, not engineering. The temptation is to over-engineer with data files and renderers for content that's static and rarely changes. Write it as HTML.

## Common Pitfalls

### Pitfall 1: Raw CV Dump Instead of Web Content
**What goes wrong:** Copying CV text verbatim creates dense, unreadable walls of text
**Why it happens:** CV text is information-dense by design (print medium)
**How to avoid:** Rewrite for web: short paragraphs, scannable headings, visual hierarchy
**Warning signs:** Paragraphs longer than 3-4 lines on screen

### Pitfall 2: Forgetting to Rebuild Tailwind CSS
**What goes wrong:** New utility classes used in HTML don't appear in output.css
**Why it happens:** Tailwind v4 scans source files at build time; new classes need a rebuild
**How to avoid:** Run `npx @tailwindcss/cli -i src/input.css -o dist/output.css` after adding new classes
**Warning signs:** Styles not applying despite correct class names

### Pitfall 3: Breaking Existing Publication Rendering
**What goes wrong:** Editing the publications section HTML in a way that removes `id="publications-list"` div
**Why it happens:** `publications.js` targets this exact ID to inject rendered HTML
**How to avoid:** Keep `<div id="publications-list"></div>` intact; only modify surrounding content
**Warning signs:** Publications section shows empty or "Loading..." forever

### Pitfall 4: Inconsistent Section Styling
**What goes wrong:** New content sections look different from the established Phase 1 pattern
**Why it happens:** Not following the alternating bg-white/bg-cream pattern and consistent heading styles
**How to avoid:** Follow established pattern: alternating backgrounds, consistent heading classes, max-w-5xl container
**Warning signs:** Sections look visually jarring or inconsistent

### Pitfall 5: Including Private Information
**What goes wrong:** Phone number or reference contact details end up on the public site
**Why it happens:** CV contains phone numbers and full reference details
**How to avoid:** Requirements explicitly say email and location only (BIO-03). References section is out of scope per REQUIREMENTS.md
**Warning signs:** Phone numbers or private emails in HTML

### Pitfall 6: Stale Scholar Metrics
**What goes wrong:** Hardcoded citation numbers become outdated
**Why it happens:** Google Scholar metrics change over time
**How to avoid:** Display "as of [date]" next to metrics, and link to live Scholar profile. Accept that static site metrics will drift -- this is fine for an academic page updated periodically

## Code Examples

### Scholar Metrics Card
```html
<!-- google scholar metrics display -->
<div class="bg-primary-50 rounded-lg p-6 max-w-md">
  <h3 class="font-heading text-lg font-bold text-primary-700 mb-4">
    <a href="https://scholar.google.com/citations?user=XXXXX"
       target="_blank" rel="noopener noreferrer"
       class="hover:text-accent transition-colors">
      Google Scholar
      <svg class="w-4 h-4 inline-block ml-1" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
      </svg>
    </a>
  </h3>
  <div class="grid grid-cols-3 gap-4 text-center">
    <div>
      <p class="text-2xl font-bold text-primary-800">14K+</p>
      <p class="text-xs text-primary-500 font-light">Citations</p>
    </div>
    <div>
      <p class="text-2xl font-bold text-primary-800">39</p>
      <p class="text-xs text-primary-500 font-light">h-index</p>
    </div>
    <div>
      <p class="text-2xl font-bold text-primary-800">67</p>
      <p class="text-xs text-primary-500 font-light">i10-index</p>
    </div>
  </div>
</div>
```

### Contact Section with Email and Location
```html
<div class="grid md:grid-cols-2 gap-8">
  <div class="flex items-start gap-3">
    <svg class="w-5 h-5 text-primary-500 mt-0.5 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
    </svg>
    <div>
      <p class="text-sm text-primary-400 font-light">Email</p>
      <a href="mailto:kinnaa@gmail.com" class="text-primary-700 hover:text-accent transition-colors">kinnaa@gmail.com</a>
    </div>
  </div>
  <div class="flex items-start gap-3">
    <svg class="w-5 h-5 text-primary-500 mt-0.5 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
      <path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
    </svg>
    <div>
      <p class="text-sm text-primary-400 font-light">Location</p>
      <p class="text-primary-700">McNeese State University<br>Lake Charles, Louisiana</p>
    </div>
  </div>
</div>
```

### Research Interest Cards
```html
<div class="grid md:grid-cols-2 gap-4">
  <div class="bg-white rounded-lg p-5 border border-primary-100">
    <h3 class="font-heading font-bold text-primary-700 mb-2">Nanocatalysis</h3>
    <p class="text-sm text-primary-600 font-light">Gold and gold-metal alloy nanoparticles for catalytic applications</p>
  </div>
  <!-- repeat for each interest -->
</div>
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| Tailwind v3 config.js | Tailwind v4 CSS-first @theme | 2025 | Already using v4; no migration needed |
| Multiple HTML pages | Single-page with anchors | Phase 1 decision | All content in one index.html |

**Nothing deprecated or changed** since Phase 1 completed (8 days ago). Stack is stable.

## Open Questions

1. **Google Scholar Profile URL**
   - What we know: Metrics are in the CV (h-index 39, 13,980 citations). The Scholar profile exists.
   - What's unclear: The exact Scholar profile URL (user ID parameter)
   - Recommendation: Use placeholder URL `https://scholar.google.com/citations?user=PLACEHOLDER` and flag for user to provide. Alternatively, search for it during implementation.

2. **Professional Headshot Photo**
   - What we know: STATE.md notes "Professional headshot photo availability unknown"
   - What's unclear: Whether a real photo exists to replace `assets/placeholder.svg`
   - Recommendation: Keep placeholder SVG for Phase 2. Photo replacement can happen anytime -- the `<img>` tag and styling are already in place.

3. **Bio Tone: First-person vs Third-person**
   - What we know: CV uses third-person objective style. Academic websites vary.
   - What's unclear: User preference
   - Recommendation: Use third-person for the hero/about section (more professional for faculty pages). Planner can note this as a review point.

## Validation Architecture

### Test Framework
| Property | Value |
|----------|-------|
| Framework | Manual browser testing (static HTML site, no test framework configured) |
| Config file | none |
| Quick run command | `open index.html` or check via `curl http://kiran.thebeakers.com` |
| Full suite command | Manual visual inspection of all sections on desktop + mobile viewport |

### Phase Requirements to Test Map
| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| BIO-01 | Bio text is present and web-adapted | smoke | `grep -c "Kiran Boggavarapu" index.html` (presence check) | N/A |
| BIO-02 | Education section has PhD, MSc, BSc entries | smoke | `grep -c "University of Hyderabad" index.html` | N/A |
| BIO-03 | Contact info shows email and location | smoke | `grep -c "kinnaa@gmail.com" index.html` | N/A |
| BIO-04 | Scholar metrics displayed with h-index | smoke | `grep -c "h-index" index.html` | N/A |
| RES-01 | Research interests listed | smoke | `grep -c "Nanocatalysis" index.html` | N/A |
| RES-02 | Research highlights present | smoke | `grep -c "Science" index.html` (journal mention) | N/A |
| PUB-01 | 77 publications render from JSON | smoke | `node -e "const d=require('./data/publications.json');console.log(d.length)"` should output 77 | N/A |
| EXP-01 | Career timeline shows 3 institutions | smoke | `grep -c "McNeese\|VCU\|PNNL" index.html` | N/A |
| EXP-02 | Awards section has Cottrell, BoR-RCS | smoke | `grep -c "Cottrell" index.html` | N/A |

### Sampling Rate
- **Per task commit:** Visual check in browser + grep smoke tests above
- **Per wave merge:** Full page visual inspection on desktop and mobile viewport
- **Phase gate:** All 9 sections populated, Tailwind rebuilt, page loads without console errors

### Wave 0 Gaps
None -- this is a static HTML content phase. No test framework needed. Verification is visual inspection + grep presence checks. The existing Tailwind build pipeline is sufficient.

## Sources

### Primary (HIGH confidence)
- CV PDF (`Kiran-Boggavarapu-CV.pdf`) - all 11 pages read and content extracted
- Existing codebase (`index.html`, `js/publications.js`, `src/input.css`) - Phase 1 architecture understood
- `data/publications.json` - 77 publications structured data verified

### Secondary (MEDIUM confidence)
- STATE.md accumulated decisions - font pairing, palette, architecture choices from Phase 1
- REQUIREMENTS.md - all 9 requirement IDs mapped and understood

### Tertiary (LOW confidence)
- Google Scholar profile URL - not found in CV, needs user confirmation

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH - no new dependencies, Phase 1 foundation is solid
- Architecture: HIGH - pattern is straightforward (fill HTML sections with content)
- Content extraction: HIGH - all data sourced directly from CV PDF
- Pitfalls: HIGH - common static site content authoring issues, well-understood

**Research date:** 2026-03-19
**Valid until:** 2026-04-19 (stable -- no moving parts, static content)
