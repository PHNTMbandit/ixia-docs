# Ixia docs

Documentation site built with TanStack Start, content-collections, Ixia UI, and Vite+.

## Development

```powershell
vp run dev
vp run content
vp check
vp test
vp run build
```

Use `vp check --fix --deny-warnings` to apply fixes and require a warning-free check.
Lint groups consecutive variable declarations without moving them across guards or effects.
React Compiler handles JSX prop memoization, so the array-prop rule is disabled alongside
the object- and function-prop rules. Shared test setup permits lifecycle hooks; the async
autocomplete permits `null` because `filter={null}` disables client-side filtering.

Content collections read the English documents from
`src/features/docs/content/en/<section>/*.mdx`. Documents use `title`,
`description`, `category`, and optional `order` frontmatter. The source tree also
contains Japanese documents, but the current collection configuration does not
select them.

Documents are real **MDX**, compiled at build time by
[Content Collections](https://www.content-collections.dev/docs/content/mdx) through
[Markdown Full](src/features/markdown-full/README.md). Each page gets a compiled `mdx`
string and a `headings` list. Don't import shared UI in `.mdx` files: Content Collections bundles
imports into each page. Named Phosphor icon imports inside preview fences resolve to per-icon ESM entries
so unused icons are tree-shaken instead of embedding the entire icon library in every page.
The displayed code retains its original imports. Components used as JSX tags (`Preview`, `Alert`, `ColorSwatches`, ...)
are registered in [the docs MDX components](src/features/docs/components/mdx/components.tsx),
and fenced code blocks render through Content Page's code block. Markdown tables use Ixia UI
styling and a keyboard-focusable horizontal scroll area.

## Shared features vs. docs pages

The CLI starter's shared features are owned by the starter: edit them in `ixia-starter/src/features`
and pull the copies here with `scripts/sync-features-from-starter.ps1`. This site uses two of them:

- [Markdown Full](src/features/markdown-full/README.md) (`markdown-full`): MDX compiled at build
  time, with the build-time `compileMdxDocument` helper. Used by every docs page.
- [Content Page](src/features/content-page/README.md) (`content-page`): the compound page layout
  (header, pagination, copy, table of contents, external links) plus a code block and preview.

Markdown Lite (plain TanStack Markdown, `markdown-lite`) exists only in the starter, and isn't
copied here. The CLI offers Lite or Full as one choice, never both. See the
[sync guide](FEATURE_SYNC.md) for how the shared files are managed.

What stays in this project is [small](src/features/docs/components/page/index.tsx):
`docsPageLink` (typed router links for previous/next), `DocsPageContent` (Markdown Full plus the
docs component map and router-aware links), and `DocsPageTableOfContents` (fixed desktop
positioning). Routes compose Content Page's parts directly:

```tsx
import { ContentPage } from "@/features/content-page";
import {
  DocsPageContent,
  DocsPageTableOfContents,
  docsPageLink,
} from "@/features/docs/components/page";

<ContentPage page={page} pages={pages} link={docsPageLink("/docs/components/$slug")}>
  <ContentPage.Header>
    <ContentPage.Header.Category />
    <ContentPage.Header.Heading>
      <ContentPage.Header.Title>{page.title}</ContentPage.Header.Title>
      <ContentPage.Header.Actions>
        <ContentPage.Copy />
        <ContentPage.Pagination>
          <ContentPage.Pagination.Previous />
          <ContentPage.Pagination.Next />
        </ContentPage.Pagination>
      </ContentPage.Header.Actions>
    </ContentPage.Header.Heading>
    <ContentPage.Header.Description>{page.description}</ContentPage.Header.Description>
  </ContentPage.Header>
  <DocsPageContent code={page.mdx} />
  <DocsPageTableOfContents />
</ContentPage>;
```

`link` keeps the layout router-agnostic: it returns the element Ixia's `Button` renders, here
TanStack Router's `Link`. Pagination sorts by explicit `order`, keeps unordered pages in
collection order after ordered pages, and navigates adjacent entries even when order values have
gaps. Boundaries render native disabled buttons, never links with empty slugs.

## Project-specific UI

For AI-assisted component documentation, follow the
[component docs guide](COMPONENT_DOCS_GUIDE.md) for concise, example-first pages.

`src/features/docs/components/catalog` owns cards, search, and the preview registry.
Cards receive their document through `<ComponentCard component={component}>`.
`ComponentCard.Preview` selects shared examples from `src/features/docs/examples`;
explicit children override the registered example. Decorative previews remain
non-interactive, while the card link remains the navigation target.

Color palettes, icon galleries, brand links, SEO, localization, and the docs MDX component
map belong to the docs feature, not the starter's shared features.
