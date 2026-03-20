# Requirements: Kiran Boggavarapu Faculty Website

**Defined:** 2026-03-08
**Core Value:** Visitors can quickly find Kiran's research profile, publications, and contact information -- a professional academic presence reflecting 77 publications and 14,000+ citations.

## v1 Requirements

### Bio & Profile

- [x] **BIO-01**: Visitor can read a professional bio adapted for web (not raw CV text)
- [x] **BIO-02**: Visitor can view education & credentials (PhD, MSc, BSc, leadership training)
- [x] **BIO-03**: Visitor can find contact information (email, location)
- [x] **BIO-04**: Visitor can see Google Scholar citation metrics (h-index 39, 14K citations)

### Research

- [x] **RES-01**: Visitor can browse research interests (nanocatalysis, hydrogen storage, green chemistry, clusters)
- [x] **RES-02**: Visitor can read research highlights and notable contributions

### Publications

- [x] **PUB-01**: Visitor can browse all 77 publications with proper academic formatting
- [x] **PUB-02**: Publications stored as structured data (JSON), not hardcoded HTML

### Experience

- [x] **EXP-01**: Visitor can view career timeline (McNeese 2008-present, VCU 2005-2008, PNNL 2002-2005)
- [x] **EXP-02**: Visitor can see awards & grants (Cottrell Award, BoR-RCS, endowed professorships)

### Design & Infrastructure

- [x] **DES-01**: Site is responsive across mobile and desktop
- [x] **DES-02**: Science-themed visual design with molecular/cluster aesthetic
- [x] **DES-03**: SEO with meta tags, Open Graph, and schema.org structured data
- [x] **DES-04**: Site hosted at kiran.thebeakers.com via Cloudflare tunnel on nitrogen

## v2 Requirements

### Teaching

- **TEACH-01**: Visitor can view courses taught listing
- **TEACH-02**: Visitor can see teaching philosophy and course development

### Students

- **STUD-01**: Visitor can see current and past research students with outcomes
- **STUD-02**: Visitor can see where former students are now

### Publications (Enhanced)

- **PUB-03**: Publications have DOI links where available
- **PUB-04**: Publications grouped by year
- **PUB-05**: Visitor can filter/search publications
- **PUB-06**: Top-tier journal papers highlighted (Science, PNAS, PRL, Nature Materials)

### Content

- **CONT-01**: Downloadable CV PDF
- **CONT-02**: Invited presentations list (international talks)
- **CONT-03**: University & department service history
- **CONT-04**: Professional service & editorial board work
- **CONT-05**: Links to media coverage (Nature Highlights, physicsworld, C&E News)

## Out of Scope

| Feature | Reason |
|---------|--------|
| Blog / news updates | Adds maintenance burden, not requested |
| CMS or admin panel | Content updates done via code, static site |
| Database backend | Static site, no dynamic content needed |
| Student portal / course materials | Separate concern from personal site |
| Contact form | Spam risk, email sufficient |
| Automated publication import | Complexity for annual update frequency |
| References section | Contains private phone numbers and emails |

## Traceability

| Requirement | Phase | Status |
|-------------|-------|--------|
| BIO-01 | Phase 2 | Complete |
| BIO-02 | Phase 2 | Complete |
| BIO-03 | Phase 2 | Complete |
| BIO-04 | Phase 2 | Complete |
| RES-01 | Phase 2 | Complete |
| RES-02 | Phase 2 | Complete |
| PUB-01 | Phase 2 | Complete |
| PUB-02 | Phase 1 | Complete |
| EXP-01 | Phase 2 | Complete |
| EXP-02 | Phase 2 | Complete |
| DES-01 | Phase 1 | Complete |
| DES-02 | Phase 3 | Complete |
| DES-03 | Phase 3 | Complete |
| DES-04 | Phase 1 | Complete |

**Coverage:**
- v1 requirements: 14 total
- Mapped to phases: 14
- Unmapped: 0

---
*Requirements defined: 2026-03-08*
*Last updated: 2026-03-08 after roadmap creation*
