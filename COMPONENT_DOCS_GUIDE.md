# Component documentation guide for AI

Write concise, example-first Ixia UI component docs. Help readers use the component quickly,
not read an essay about it. Preserve existing author-written examples unless asked to replace them.

## Verify the API first

- Check the installed component's exports, types, and implementation in
  `node_modules/ixia-ui-react/dist/<component>`. Use the matching library source when available.
- Verify import paths, prop values, defaults, required parts, and inherited behavior.
  Do not guess from another library or an older example.
- Check [existing pages](src/features/docs/content/en/components) and the
  [MDX component map](src/features/docs/components/mdx/components.tsx) before adding helpers.
- External docs may inspire presentation, but are not the source of truth for Ixia's API.

## Page structure

Create or update `src/features/docs/content/en/components/<slug>.mdx` and its Japanese
counterpart, `src/features/docs/content/ja/components/<slug>.mdx`. Keep both locales in sync:
the same sections, examples, and API tables, with translated prose and labels.

```yaml
---
title: Component Name
description: One short sentence explaining what the component does.
category: Component
---
```

Add `baseUI`, `source`, or `storybook` links only when verified. Preserve existing metadata.
Do not add an H1 or repeat the description; the page header already renders them.

Use this order:

1. **Import**: the public package import.
2. **Usage**: the smallest useful live example.
3. **Relevant examples**: variants, sizes, composition, or states that teach something new.
   Omit sections that do not apply. Combine Usage with the first example when redundant.
4. **API Reference**: the final section.

## Code and previews

An ordinary fence is code-only, without a header:

````mdx
## Import

```tsx
import { Button } from 'ixia-ui-react/button'
```
````

Add `preview` to a JSX or TSX fence for Code and Preview tabs:

````mdx
## Usage

```tsx preview
<Button>Save changes</Button>
```
````

- Put example-only imports, such as `@phosphor-icons/react` icons, at the top of the preview
  fence that uses them, not as MDX imports at the top of the page. End each import with `;` so the
  Code tab highlights the JSX after it correctly. Repeat the import in every fence that uses it.
  Otherwise, preview fences contain renderable JSX, not hook declarations or component function
  definitions.
- Prefer components already registered in the MDX component map. Register reusable demos there,
  or use necessary MDX imports and confirm they compile. Never assume a component is in scope.
- Register UI components in that map instead of bundling the library separately into each page.
- For stateful interactions, use a small working demo component rather than a nonfunctional snippet.
- Show compound parts in their intended composition. Do not invent a simplified API.
- Group comparable variants in one preview instead of repeating nearly identical sections.
- Do not duplicate the preview JSX outside its fence or manually recreate the tabs.

## Keep the prose lean

- Default to a heading and an example. Add at most one short explanatory sentence when useful.
- Open each example with one sentence naming the prop or part, the component it belongs to, and
  what it controls. For example: "Use the `size` prop on `Avatar` to control its dimensions." or
  "Place an icon inside `Avatar.Badge` to replace the status dot."
- Explain a choice, constraint, or surprising behavior; do not narrate visible code.
- Avoid introductions, conclusions, marketing language, repeated prop descriptions, and generic
  "best practices" sections.
- Do not add ARIA attributes, ARIA props, or accessibility guidance to examples or API tables;
  readers add those themselves.
- Use realistic labels. Keep examples focused, with no unnecessary wrappers, decorative styling,
  code comments, or placeholder event handlers.
- Stop adding examples when they no longer teach a distinct behavior.

## API reference

Use a Markdown table with these columns:

```md
| Prop | Values / type | Default | Description |
| ---- | ------------- | ------- | ----------- |
```

- Include component-specific props and the inherited props readers actually need.
  Link to upstream documentation for the rest instead of copying every native attribute.
- Use exact public names and types. Escape union separators as `\|`.
- Put values and types in inline code. Use `-` for no default, not for an unverified default.
- Keep each description to one short sentence; identify required props there.
- Explain group-inherited or context-dependent defaults once above the table.
- For compound components, use a small table per relevant part within this final section.
- Let the renderer style the table. Do not add custom table JSX or inline layout styles.

## Before finishing

- Remove any sentence that merely repeats the heading, example, or API table.
- Confirm every example uses supported props, resolves its components, and works as shown.
- Run `vp run content` after changing MDX. If demo components or wiring change, run the
  relevant checks and tests too.
- Inspect previews and the API table in light and dark themes and at a narrow viewport.
- Keep edits scoped to the requested docs. Do not overwrite unrelated changes or run a blanket
  starter sync.
