# Feature Landscape

**Domain:** Academic faculty personal website (Chemistry professor, senior researcher)
**Researched:** 2026-03-08
**Confidence:** HIGH (well-established domain with clear conventions)

## Table Stakes

Features visitors expect. Missing any of these makes the site feel incomplete or unprofessional.

| Feature | Why Expected | Complexity | Notes |
|---------|--------------|------------|-------|
| Professional bio/about section | First thing visitors look for; establishes who this person is | Low | 2-3 paragraph summary from CV header, plus professional photo |
| Publication list (all 77 papers) | Primary reason collaborators/editors visit; core academic currency | Medium | Needs proper formatting with journal names, years, co-authors. Bold author name throughout |
| Google Scholar metrics display | h-index 39, 14K citations -- these numbers signal research impact instantly | Low | Static display of key metrics (citations, h-index, i10-index) with link to full Scholar profile |
| Research interests section | Visitors need to know what you work on to decide if collaboration fits | Low | 4 areas: nanocatalysis, hydrogen storage, green chemistry, cluster structure/reactivity |
| Education and credentials | Expected on any academic CV site | Low | PhD, MS, BS plus leadership training |
| Professional experience timeline | Career trajectory matters for tenure committees, collaborators, students | Low | McNeese (2008-present), VCU (2005-2008), PNNL (2002-2005) |
| Contact information | Must be findable within seconds; primary conversion action | Low | Email, phone, office location at McNeese. No contact form needed (adds complexity, spam risk) |
| Responsive/mobile design | ~50% of academic web traffic is mobile; committees review on phones | Medium | Must work on phone, tablet, desktop. Tailwind makes this straightforward |
| Downloadable CV (PDF) | Committees, editors, and award reviewers need the formal document | Low | Link to the existing 11-page PDF |
| Navigation between sections | Content is too long for a single scroll; needs clear wayfinding | Low | Either single-page with anchor nav or multi-page. Single-page with smooth scroll is simpler |
| Awards and grants section | Signals research caliber; Cottrell Award, BoR-RCS, $800K instrumentation are impressive | Low | Chronological list with amounts where appropriate |
| Teaching section | Students visit to learn about courses; committees evaluate teaching record | Low | Courses taught, new courses developed (computational chemistry, nanoscience, etc.) |

## Differentiators

Features that set the site apart from a typical department page or generic academic profile. Not expected, but valued.

| Feature | Value Proposition | Complexity | Notes |
|---------|-------------------|------------|-------|
| Research area pages with narrative | Instead of just listing interests, tell the story of each research thread (clusters, nanocatalysis, hydrogen storage) with key publications linked | Medium | 3-4 research area cards/sections, each with 2-3 paragraphs and links to landmark papers. Much more engaging than a bullet list |
| Publication DOI links | Every paper links directly to its DOI, making the list immediately actionable for readers | Medium | Use https://doi.org/[DOI] format. Will require looking up DOIs for older papers (pre-2000 may not have them) |
| Highlighted publications (Science, PNAS, Nature Materials, PRL) | Call out the highest-impact work separately; these journals carry enormous weight | Low | A "selected publications" or "highlights" section above the full list. 8-10 papers from top-tier journals |
| Citation trend visualization | The Google Scholar bar chart showing citations by year (currently ~800/year) tells a compelling growth story | Medium | Simple bar chart using CSS or a lightweight chart. No heavy library needed |
| Student mentorship showcase | Lists current and past students with their outcomes (now at Northwestern, UNM, industry, medical school) | Low | Demonstrates mentorship impact; attractive to prospective students |
| Research media/press mentions | Nature Highlights, C&E News feature, physicsworld coverage -- these are rare for any professor | Low | "In the Media" section with links to coverage. Strong credibility signal |
| Science-themed visual design | Molecular/cluster imagery reflecting computational chemistry work; not generic corporate academic template | High | Custom CSS with molecular aesthetic (orbital shapes, cluster geometry motifs, periodic table colors). This is what makes it memorable |
| Invited presentations with locations | International talks (Japan, Vietnam, France, Mexico, India) show global research impact | Low | Map or styled list showing geographic breadth of speaking invitations |
| Book edited section | Edited "Clusters: Structure, Bonding, and Reactivity" (Springer, 2017) -- not common for faculty at teaching universities | Low | Prominent placement with cover image if available |
| Professional service highlights | Editorial board (Heliyon), Associate Editor (Molecules), journal reviewer for top journals | Low | Signals community standing and peer recognition |

## Anti-Features

Features to explicitly NOT build. Each would add complexity without proportional value.

| Anti-Feature | Why Avoid | What to Do Instead |
|--------------|-----------|-------------------|
| Blog / news feed | Creates maintenance burden; stale blog is worse than no blog. Kiran's value is in publications, not blog posts | Keep site static. Update publications list when new papers publish (yearly) |
| CMS / admin panel | Massive overengineering for a site that changes once or twice a year | Edit HTML directly. Content is stable (CV updates are infrequent) |
| Contact form | Spam magnet, requires backend processing, adds server complexity | Display email address directly. Academics expect to email, not fill forms |
| Database backend | No dynamic content needed. 77 publications can live in HTML or a JSON file | Static site, zero server dependencies beyond file serving |
| Analytics / tracking | Not requested, adds privacy concerns, cookie banners | If needed later, add a simple privacy-respecting counter (no Google Analytics) |
| Student portal / course materials | Separate concern with different access needs and update frequency | Link to McNeese course pages or a separate teaching site if ever needed |
| Social media feed integration | Twitter/X embeds break, load slowly, distract from academic content | Simple icon links to profiles (Google Scholar, ORCID, ResearchGate) if they exist |
| Search functionality | With 77 publications on one page, browser Ctrl+F is sufficient | Use clear section headers and anchor links for navigation |
| Automated publication import (from Google Scholar API, etc.) | Google Scholar has no public API; scraping is fragile and against ToS | Maintain publication list manually in HTML/JSON. Update annually |
| Multi-language support | English is the lingua franca of chemistry research; no audience need | Single language (English) |
| Dark mode toggle | Adds CSS complexity for a site with limited repeat visitors | Pick one well-designed theme and commit to it |

## Feature Dependencies

```
Navigation → All content sections (nav needs sections to exist)
Research area pages → Publication list (research pages link to relevant papers)
Highlighted publications → Full publication list (subset relationship)
DOI links → Publication list (enhancement of existing list)
Citation visualization → Google Scholar metrics (same data source)
PDF download → CV PDF file (already exists in repo)
Science-themed design → All visual elements (design is cross-cutting)
```

## MVP Recommendation

**Phase 1 -- Core content (all table stakes):**
1. Professional bio with photo placeholder
2. Full publication list (all 77 papers, properly formatted)
3. Research interests section
4. Education, experience, teaching, awards, service sections
5. Contact information
6. PDF download link
7. Responsive single-page layout with section navigation

**Phase 2 -- Differentiation (high-value, low-effort differentiators):**
1. Highlighted publications callout (Science, PNAS, Nature Materials, PRL)
2. DOI links on publications
3. Student mentorship showcase
4. Research media/press mentions
5. Science-themed visual design (molecular aesthetic)

**Defer:**
- Citation trend visualization: Nice but not essential; link to Google Scholar profile instead
- Research area narrative pages: Valuable but requires writing original content beyond what's in the CV
- Invited presentations map: Geographic visualization adds complexity for modest payoff

## Content Inventory (from CV)

The CV contains all content needed for the site. No original writing required for MVP.

| CV Section | Content Volume | Site Section |
|------------|---------------|-------------|
| Header/summary | 1 paragraph | Bio/About |
| Education | 4 entries (PhD, MS, BS, leadership training) | Education |
| Professional Experience | 3 positions with details | Experience |
| Research Interests | 4 bullet points + highlights | Research |
| Publications | 77 papers + 1 edited book | Publications |
| Google Scholar metrics | Citations, h-index, i10-index | Metrics display |
| Research Recognition | 6 media mentions | Press/Media |
| University Service | 6 items | Service |
| Professional Service | 4 items (editorial, reviewing) | Service |
| Invited Presentations | ~20 talks | Presentations |
| Awards & Grants | ~12 items | Awards |
| Affiliations | 3 societies | Footer or About |
| Student Supervision | 2 current + 7 past students | Students/Mentorship |
| References | 5 people | Omit from website (references are for formal applications, not public display) |

## Sources

- [35 Page Ideas for Your Academic Personal Website](https://theacademicdesigner.com/2025/35-page-ideas-for-your-academic-personal-website/)
- [Winners of the Best Personal Academic Websites Contest 2025](https://theacademicdesigner.com/2025/winners-of-the-best-personal-academic-websites-contest-2025/)
- [Creating a simple and effective academic personal website (Elsevier)](https://www.elsevier.com/connect/creating-a-simple-and-effective-academic-personal-website)
- [Personal Academic Webpages: How-To's and Tips (Berkeley Townsend Center)](https://townsendcenter.berkeley.edu/blog/personal-academic-webpages-how-tos-and-tips-better-site)
- [Build a Publications List for Your Academic Website (Dr. Martin Lea)](https://martinlea.com/how-to-prepare-your-publications-list-for-your-personal-academic-website/)
- [Example Faculty Website (Amherst College)](https://www.amherst.edu/news/communications/web-design-communications-services/example-faculty-site)
