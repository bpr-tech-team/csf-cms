# Page URLs

The frontend uses Next.js App Router segments, configuration redirects and
`NextResponse.redirect` in Proxy. Payload stores the page type and a localized
slug; the routing policy lives in `src/utilities/getPagePath.ts`.

| Page type  | Czech              | English               |
| ---------- | ------------------ | --------------------- |
| `standard` | `/{slug}`          | `/en/{slug}`          |
| `service`  | `/sluzby/{slug}`   | `/en/services/{slug}` |
| `computer` | `/produkty/{slug}` | `/en/products/{slug}` |
| `branch`   | `/kontakt/{slug}`  | `/en/contact/{slug}`  |
| `post`     | `/posts/{slug}`    | `/en/posts/{slug}`    |

Czech is the default locale and has no `/cs` prefix. A standard page with slug
`home` uses `/` or `/en`. Other types keep `home` as a regular slug within their
section. Page types cannot be changed after the first save.

The product section retains the internal `computer` value for compatibility with
stored pages and versions. Its admin labels are Product / Produkt / Produkty.
The erroneous `/pocitace/{slug}` and `/en/computers/{slug}` prefixes have no routes
or aliases; products use only `/produkty/{slug}` and `/en/products/{slug}`.

Each page has one canonical URL per locale. An English page without a translated
slug uses the Czech slug in the English section. If the English slug exists,
requests using the Czech slug redirect to it. Old flat service/computer URLs,
the former Czech aliases, and `/en/kontakt/{slug}` also redirect to the canonical
URL with HTTP 308 before rendering. `/home`, `/en/home` and the old
`/en/kontakt/{slug}` prefix use configuration redirects without a CMS lookup.
The latter can take a second hop if its slug also needs an English translation.

Section pages select only their own page type. Proxy also recognizes explicitly
listed legacy aliases. An alias never renders another copy of the page. Missing/unpublished
pages retain the existing Payload Redirects lookup and then return not found.
Draft preview continues to work on the canonical typed route.

Branch map positions are stored once in `branchInfo.mapPosition`. Hero maps
highlight this position; Footer maps store only branch relationships and their
display order, and resolve positions from the referenced published pages.
Branches without a position are omitted from the Footer map. If multiple selected
branches share a city, the first visible one in the Footer's order is used.

The public branch directory includes every published `branch` page, including
published test pages. It supplies the `LocalBusiness` departments in JSON-LD.
Addresses, primary phone numbers, email addresses and localized page URLs come
from those pages. The shared Organization/ProfessionalService address comes from
the branch selected as `ContactDetails.headOffice`; unpublished or deleted head
offices are not replaced with an arbitrary branch. Existing multiline Czech
addresses ending in a postal code and city are emitted as `PostalAddress`;
unrecognized address formats remain Schema.org Text without guessed components.

Both the public directory and branch relationships use the `branches` cache tag.
Branch edits, publication changes and deletion invalidate it in both languages.
The canonical-map migration copies legacy Footer positions into pages and their
versions before removing the redundant Footer field; conflicting assignments
stop the migration before any content is changed.

The `branchDetails` block (Informace o pobočce) reads opening hours and contacts
from `branchInfo`. Hours appear on the left and contacts on the right on wide
screens; narrow screens stack them in that order. Empty opening hours omit that
column. Optional ordered `branchInfo.images` are shared across languages and use
the existing Gallery below the information, with autoplay off. A valid optional
`branchInfo.mapEmbedUrl` adds an interactive Google Maps iframe beside the gallery.
At `lg` (1024px) and above, both panels use equal-width columns with a 24px gap;
below that they stack with the gallery first. Paired panels use an 8:7 crop,
20px rounded corners without borders. Gallery indicators remain below the
photo so the photo and map boundaries align even with multiple slides.
One image opens in the same lightbox without carousel arrows; multiple images
can be switched manually. The enlarged view shows the full original image.
A gallery without a map retains its full-width 21:9 crop; a map without photos
uses the full width at 21:9 with a minimum height of 280px. Without either, the
media row is omitted. Invalid map URLs are rejected in the editor and omitted
at render time. The shared map URL is editable in Branch details; paste only the
iframe src from Google Maps Share → Embed a map. Existing map data is reused;
no database schema migration is needed.

Gallery blocks, galleries within Flexible content, and the Branch information
block offer `showControls` (Zobrazit ovládání), enabled by default. Disabling it
hides inline arrows, indicators and the zoom button. Swiping, keyboard navigation
and clicking the image to open the lightbox remain available; the lightbox keeps
its controls. Autoplay galleries retain a pause/resume button revealed by keyboard
focus, even with inline controls hidden.

Static generation and on-demand revalidation remain enabled. Proxy matches only
page URLs that need alias or localized-slug resolution; homepages, assets, API,
admin and canonical Czech branch/post routes bypass it. Its Payload lookup
selects only `slug` and `pageType` at depth 0 with public access. An English
fallback may need two extra reads to resolve the document's translated slug.
No additional persistent routing cache or service is introduced. Draft-preview
requests bypass the public redirect lookup; Next.js validates the preview cookie
in the renderer, which still enforces the canonical path.

Redirects run before ISR because Next.js 16.3.6 can emit duplicate `Location`
headers when generating a cached redirect on demand
([upstream issue](https://github.com/vercel/next.js/issues/82117)). This keeps
canonical pages static without patching Next.js or rendering every page per request.

Links, rich text, emails, preview, SEO, sitemap and exact cache invalidation use
the same mapping. Cache invalidation includes redirect entry points and both
localized slugs. Slug history is not stored automatically: use the existing
Payload Redirects collection for renamed slugs that must continue to work.

To introduce a new page type, add its CS/EN sections to `pagePathPrefixes`, list
any actual legacy prefixes, and add the corresponding Next.js route files. Both
maps are checked against the generated Payload page-type union by TypeScript.
Do not derive stable URLs from translated admin labels.

Articles are regular `pages` documents with `pageType: "post"`. Their title,
preview image and short text feed article cards; the detail page renders only
layout blocks. Preview and metadata tabs (authors and related
articles) are shown for this type only. Related articles target `pages` filtered
to `post`, and the related-posts block controls their position in the layout.

The article migration adds the `post` page type, preview fields and related-posts
block, and removes the legacy `posts` and `categories` collections with their
data and tables. Existing pages and their layout tables are preserved.
Independent product groups inside catalog blocks are unaffected.

The Posts grid (`postsGrid`) layout block automatically lists published `post`
pages with title search, newest/oldest sorting by `publishedAt`, and pagination.
Editors can choose light or dark appearance, an optional heading/anchor, section
spacing, and 6, 12 (default), or 24 cards per page. The existing Card and grid are
shared with the standalone archive. Multiple blocks keep independent URL state
under `posts_<blockId>_q`, `posts_<blockId>_sort`, and `posts_<blockId>_page`.

The first page is rendered on the server and cached with the `post-cards` tag;
published post changes and deletions expire that tag in both locales. Browser
interactions use the no-store `/api/post-cards` endpoint. Query parameters apply
after hydration so adding a block does not change a CMS page's ISR mode. Public
selection always enforces `pageType=post`, `_status=published`, `draft=false`,
and collection read access, including in layout preview. Search uses the existing
case/accent-insensitive `contains` operator and the displayed title: English when
present, otherwise Czech. Bodies, authors, and media captions are excluded from
card responses. The block migration includes localized layouts and versions and
fills missing published post dates from creation dates; these derived dates are
retained on rollback. Ordinary edits preserve the publication date.

The standard list view's Create button inherits a single page type from the
current filters, preserving the locale and configured admin route. The create
form resolves that validated type as its initial default; this applies to every
page type. Unfiltered and mixed-type lists use the standard create form. The
existing rule that a saved page cannot change type remains in force.

# Headers

Headers are records of the `headers` collection (Hlavičky), not a global. Each
page selects at most one in its sidebar field `header`, next to `footer`; the
choice is shared by all languages, while the header content (navigation,
submenus, customer zone, contact button) is localized. A page without a header
renders without one, and the admin shows a warning. Routes not backed by a page
(post list and its pagination, 404, the service customer zone) use
`site-settings.systemHeader` (Nastavení webu). Headers have no drafts.

Each header lists the pages using it (`usedBy` join). Deleting a header is
allowed: the database clears the reference and those pages render without it.
The join cannot list system routes, so when Site settings select the header
for them, its sidebar shows a notice with a link to Site settings that also
states what deleting it does (`SystemPagesNotice`); Payload's delete dialog
offers no per-collection text.

The layout no longer renders the header. `PageTemplate` wraps the page in
`PageFrame` (`src/components/PageFrame`), which renders the header before the
article and the footer after it; system routes use `<PageFrame system>`, which
takes both from Site settings. Without a header the frame sets
`--site-header-height: 0px`, so a hero no longer pulls up under a missing
header and form anchors scroll to the top. The header is read by ID through
`headerPart.getCached`, tagged `header_{id}` and `headers`. Editing or deleting a header expires its tag,
which refreshes every page and system route that rendered it. Changing a
page's header revalidates that page only; changing Site settings expires
`global_site-settings`. URL changes of linked pages and media edits expire the
shared `headers` tag.

System routes read Site settings through `siteSettingsGlobal.getCached`
(`src/globals/SiteSettings/cache.ts`, built by `defineCachedGlobal`), which
shares its tag with the global's revalidation hook. Every data cache key goes
through `cacheData` (`src/utilities/dataCache.ts`) and is scoped to the Vercel
deployment, so a release never reads entries of an older shape and no cache
versions need bumping; ESLint rejects direct `unstable_cache` imports.

The `20261212_105818_separate_headers` migration moved the former Header global
into the record "Hlavní" with its content, relationship paths and IDs, and
assigned it to all pages, their versions and Site settings. Its `down` restores
the global from the system pages header (or the first one), deleting edit
locks on headers first. The shared SQL helpers for such moves live in
`src/migrations/lib/` (`copyTableFamily.ts`, `documentLocks.ts`).

# Footers

Footers are records of the `footers` collection (Patičky), not a global. Each
page selects at most one in its sidebar field `footer`; the choice is shared by
all languages, while the footer content itself is localized. A page without a
footer renders without one, and the admin shows a warning. Routes not backed by
a page (post list and its pagination, 404, the service customer zone) use
`site-settings.systemFooter` (Nastavení webu). Footers have no drafts.

Each footer lists the pages using it (`usedBy` join). Deleting a footer is
allowed: the database clears the reference and those pages render without it.
The join cannot list system routes, so when Site settings select the footer
for them, its sidebar shows a notice with a link to Site settings that also
states what deleting it does (`SystemPagesNotice`); Payload's delete dialog
offers no per-collection text.

The layout no longer renders the footer; `PageFrame` renders it after the
content (see Headers). It reads the footer by ID through `footerPart.getCached`,
tagged `footer_{id}` and `footers`. Editing or
deleting a footer expires its tag, which refreshes every page and system route
that rendered it. Changing a page's footer revalidates that page only; changing
Site settings expires `global_site-settings`. URL changes of linked pages and
media edits expire the shared `footers` tag.

The `20261212_100404_separate_footers` migration moved the former Footer global
into the record "Hlavní", assigned it to all pages, their versions and Site
settings, and dropped the hidden legacy fields (`tagline`, `columns`, `navItems`).

# Layout parts

Headers and footers share one implementation in `src/layoutParts`.
`defineLayoutPart` (in `collections/{Headers,Footers}/part.ts`) names the
collection, the page field and the Site settings field, and provides the cache
tags, `relationId`, `getCached` and the revalidation hooks.
`layoutPartCollection` adds the shared collection config (access, `title`, the
`usedBy` join, `SystemPagesNotice`, hooks, admin texts under `csf:{slug}`), so
`Headers` and `Footers` declare only their content fields. `layoutPartField`
builds the selection field for pages (with the missing-selection warning) and
for Site settings. Site settings depend on the parts, never the reverse.
