# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Technical peers, potential collaborators or hiring evaluators, and general readers/visitors arriving at JAY's personal site to understand his engineering work, view his photography, and read his technical articles in one place.

## Product Purpose

A unified personal publication and showcase built as an independent NotionNext theme (`themes/<theme>/`, keeping NotionNext's `lib/db/` Notion data pipeline and `pages/` routing intact for Vercel deployment). It elevates three co-equal pillars—Portfolio (GitHub projects, project intro pages, and web apps), Photo Collections, and Blog Articles—with a coherent tactile/skeuomorphic physical-metaphor experience tying all three together.

## Positioning

Readable software engineering writing ("Textbooks shouldn’t require a cryptologist to decode -- welcome to readable software engineering") paired with shipped software artifacts and original photography inside a single tactile physical-metaphor world, directly driven by JAY's live Notion database (`NOTION_PAGE_ID: 1d33690b3830808eb942dbc8921ffc62`) and Vercel ISR pipeline.

## Operating Context

- Authoring happens entirely inside JAY's Notion database (`zh-CN` default locale, `NEXT_REVALIDATE_SECOND: 60` ISR cache).
- Content classification uses Notion's `category` property (e.g., Portfolio/Projects vs Photography/Photo vs Blog Articles) with structured project metadata (GitHub URL, live Web demo URL, intro page link, tech stack, photo location/EXIF/notes) read from Notion's `ext` JSON field or page properties/body, plus resilient fallback when Notion entries are still sparse.
- Implementation integrates as a self-contained theme inside `themes/<theme>/index.js` exporting `THEME_CONFIG` and standard NotionNext layout components (`LayoutBase`, `LayoutIndex`, `LayoutPostList`, `LayoutSlug`, `LayoutArchive`, `LayoutSearch`, `LayoutCategoryIndex`, `LayoutTagIndex`, `Layout404`), activated via `blog.config.js` / `NEXT_PUBLIC_THEME`.

## Capabilities and Constraints

- Must preserve NotionNext v4.11.0 (Next.js 15.5.28 Pages Router, React 18.3.1, Tailwind CSS 3.4.19) data contracts (`allNavPages`, `posts`, `latestPosts`, `categoryOptions`, `tagOptions`, `customMenu`, `siteInfo`, `notice`, `post.blockMap`, `post.toc`), password-protected posts (`ArticleLock`), RSS/Sitemap/SEO, and `react-notion-x` (`NotionPage`) compatibility so upstream `notionnext-org/NotionNext` Notion-API updates remain mergeable.
- Top-level navigation and homepage architecture treat Portfolio, Photo Collections, and Blog Articles as three co-equal pillars, while adapting each column's browsing/reading behavior to its medium.
- Decision comps were produced with Codex (`gpt-6.1-terra` via `codex-castor`) and used as critique reference for implementation.

## Brand Commitments

- Name / Author: `JAY`
- Bio: `Textbooks shouldn’t require a cryptologist to decode -- welcome to readable software engineering.`
- Assets on hand: `/Users/jay/Desktop/NotionNext/public/avatar.png`, `/Users/jay/Desktop/NotionNext/public/avatar.svg`
- User-stated aesthetic direction constraint (details to be resolved in `new-work`): skeuomorphic design ("拟物化设计") employing one or a few cohesive physical metaphors to connect the Portfolio, Photo Collections, and Blog Articles columns.

## Evidence on Hand

- `/Users/jay/Desktop/NotionNext/blog.config.js` and `/Users/jay/Desktop/NotionNext/conf/*.config.js` (personal NotionNext configuration and site bio/author/locale).
- `/Users/jay/Desktop/NotionNext/public/avatar.png` and `/Users/jay/Desktop/NotionNext/public/avatar.svg`.
- No fabricated projects, GitHub repo stats, or original photographs may be claimed as real personal works; sample/placeholder records used prior to full Notion population must be clearly structured and driven by Notion data with honest empty/pending states.

## Product Principles

- Treat Portfolio, Photo Collections, and Blog Articles as co-equal pillars while matching each surface's interaction model to how visitors consume it (interactive showcase, visual inspection, calm long-form reading).
- Keep the theme cleanly isolated under `themes/<theme>/` with explicit configuration mapping for Notion `category` and `ext` fields so authoring remains effortless in Notion and upstream merges stay clean.
- Enforce physical-metaphor causality and restraint: tangible media metaphors only where they clarify browsing and transitions, never trapping long-form reading inside decorative chrome.
- Preserve full keyboard navigation, screen-reader semantics, responsive mobile adaptation, and `prefers-reduced-motion` support across all tactile interactions.
