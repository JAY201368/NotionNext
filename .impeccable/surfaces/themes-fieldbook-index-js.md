---
version: 1
slug: "themes-fieldbook-index-js"
primary_target: "themes/fieldbook/index.js"
related_targets: ["themes/fieldbook/config.js","themes/fieldbook/style.js","blog.config.js"]
---

# Surface Brief: Field Explorer's Binder (`themes/fieldbook`)

- **Scope & Visitor Modes**: Full NotionNext theme (`themes/fieldbook/index.js`, `config.js`, `style.js`, `components/*`, activated via `blog.config.js` `THEME: 'fieldbook'`). Homepage (`/`) and dedicated Portfolio / Photos showcase views operate in **Experience** mode; long-form project write-ups and technical articles (`LayoutSlug`) shift cleanly into calm **Read** mode inside the fieldbook frame.
- **Audience & Job**: Technical peers, potential collaborators, and general readers visiting JAY's site to evaluate shipped GitHub/Web projects, browse original photography sets, and read software engineering articles in a light, crisp, breathable setting.
- **Chosen Direction & User Refinement**: **Field Explorer's Ring-Bound Fieldbook (`assigned-fieldbook`, critique reference `.impeccable/mocks/decision/assigned.png`, code-led session)**, explicitly tuned per user guidance to a **clean, airy, lightly weighted aesthetic ("清秀干净、不过于浓重、轻快有呼吸感")**: replace heavy dark book-cover borders and distressed textures with a light sage-linen binding rim (`#e7e9e4`), crisp warm cotton grid paper (`#faf8f3`), slender matte-nickel binder rings, subtle 1px structural rules, generous whitespace, and delicate glassine sleeve framing.
- **Signature Interaction & Motion Grammar**: Top physical binder index tabs (`Portfolio`, `Photos`, `Blog`, `Archive`) with light latching terracotta/cobalt indicators; blueprint project cards with distinct diagram/title intro links and isolated `Repository ↗` / `Live Demo ↗` tabs; translucent glassine photo sleeves that lift cleanly on hover/focus and open an L3 frosted-glass Loupe Lightbox (`←/→/Esc`, scroll lock, focus restoration); grid-ruled essay folios transitioning into a calm `65–75ch` reading column on article pages; dark mode flips cleanly to a refined Night Fieldbook desk (`#1b1f1c` matte dark paper, `#131614` quiet canvas border, `#78a9ff` blueprint line, `#e07b58` stamp). Motion honors `prefers-reduced-motion` and uses crisp exponential ease-out (`cubic-bezier(0.22, 1, 0.36, 1)`).
- **Notion Data Mapping**: Portfolio entries match `FIELDBOOK_PORTFOLIO_CATEGORIES` (`Portfolio`, `Project`, `Projects`, `作品`, `作品集`, `项目`); Photography entries match `FIELDBOOK_PHOTO_CATEGORIES` (`Photo`, `Photos`, `Photography`, `Gallery`, `摄影`, `照片`, `照片集`, `相册`); all remaining `Post` items belong to Blog Articles. Structured `ext` JSON carries `github`, `demo`, `scope`, `status`, `diagram` for projects and `frame`, `location`, `camera`, `film` for photos, with honest dashed-rule empty slots when Notion categories are unpopulated.

## Direction contract

THESIS: Every section of JAY's personal site—GitHub/Web projects, photography albums, and readable software engineering essays—is bound as distinct, airy inserts inside one crisp three-ring engineering fieldbook, refusing both generic SaaS Bento grids and heavy dark-vintage skeuomorphic clutter.

OWN-WORLD: Soft sage-linen binding perimeter (`#e7e9e4`), slender matte-nickel three-ring binder spine on desktop left gutter, bright warm cotton fine-grid paper (`#faf8f3`), crisp blueprint cobalt ink (`#2b5c9e`) for engineering specs/links, refined terracotta stamp (`#c96442`) reserved strictly for active divider tabs and status seals, paired with self-hosted Archivo display type (medium-semibold weights), Source Serif 4 editorial notes, and JetBrains Mono exclusively for code, dates, and frame stamps.

STORY: A visitor immediately recognizes JAY as a software engineer, photographer, and clear technical writer; inspects real shipped projects via GitHub/Demo tabs or deep project pages; examines full-color photographs inside crisp translucent sleeves and a loupe lightbox; and reads long-form essays in an uncrowded, high-contrast paper column.

FIRST VIEWPORT: Top binder divider tabs (`Portfolio`, `Photos`, `Blog`, `Archive`) extend lightly from the upper binding edge; below the airy ring-bound masthead (`JAY` mark, bio "Textbooks shouldn't require a cryptologist to decode -- welcome to readable software engineering.", and quiet search/appearance controls), a balanced two-column open spread pairs crisp blue-line project spec sheets on the left with a 2x2 translucent glassine contact sleeve of selected photos on the right, while a clean grid-ruled Latest Essays strip anchors the bottom fold with direct entry to each pillar.

FORM: Field Explorer's Ring-Bound Fieldbook, candidate 3 of 7 on the ordered grounded list, `seed:d3ff285fefc19f43`.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
