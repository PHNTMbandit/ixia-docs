// content-collections.ts
import { fileURLToPath } from "node:url";
import { defineCollection, defineConfig } from "@content-collections/core";
import { visit as visit3 } from "unist-util-visit";
import { z } from "zod";

// src/features/highlight/utils/rehype-highlight.ts
import { rehypeHighlightCodeBlocks } from "@tanstack/highlight/rehype";

// src/features/highlight/utils/highlighter.ts
import { createHighlighter } from "@tanstack/highlight/core";
import { css } from "@tanstack/highlight/languages/css";
import { diff } from "@tanstack/highlight/languages/diff";
import { html } from "@tanstack/highlight/languages/html";
import { js } from "@tanstack/highlight/languages/js";
import { json } from "@tanstack/highlight/languages/json";
import { jsx } from "@tanstack/highlight/languages/jsx";
import { shell } from "@tanstack/highlight/languages/shell";
import { ts } from "@tanstack/highlight/languages/ts";
import { tsx } from "@tanstack/highlight/languages/tsx";
var highlighter = createHighlighter({
  languages: [css, diff, html, js, json, jsx, shell, ts, tsx]
});

// src/features/highlight/utils/rehype-highlight.ts
var highlightRehype = [
  rehypeHighlightCodeBlocks,
  { highlighter }
];

// src/features/markdown-full/utils/compile-mdx.ts
import { compileMDX } from "@content-collections/mdx";
import remarkGfm2 from "remark-gfm";

// src/features/markdown-full/utils/code-preview.ts
import { SKIP, visit } from "unist-util-visit";
var PREVIEW_FLAG = /(?:^|\s)preview(?:\s|$)/;
var PREVIEW_LANGUAGES = /* @__PURE__ */ new Set(["jsx", "tsx"]);
function isEsm(node) {
  return typeof node === "object" && node !== null && "type" in node && node.type === "mdxjsEsm";
}
function keepNewSpecifiers(statement, imported) {
  if (statement.type !== "ImportDeclaration" || !statement.specifiers?.length) {
    return true;
  }
  statement.specifiers = statement.specifiers.filter(({ local }) => {
    if (imported.has(local.name)) {
      return false;
    }
    imported.add(local.name);
    return true;
  });
  return statement.specifiers.length > 0;
}
function dedupeImports(nodes, imported) {
  return nodes.filter((node) => {
    const estree = isEsm(node) && node.data?.estree;
    if (!estree) {
      return true;
    }
    estree.body = estree.body.filter((statement) => keepNewSpecifiers(statement, imported));
    return estree.body.length > 0;
  });
}
function isPreviewFence({ lang, meta }) {
  return Boolean(lang && PREVIEW_LANGUAGES.has(lang) && PREVIEW_FLAG.test(meta ?? ""));
}
function isRoot(node) {
  return node.type === "root";
}
function unwrapParagraphs(tree) {
  visit(tree, "paragraph", (node, index, parent) => {
    if (!parent || index === void 0) {
      return void 0;
    }
    const siblings = parent.children;
    siblings.splice(index, 1, ...node.children);
    return [SKIP, index];
  });
  return tree.children;
}
function createElement(name, children, code) {
  const attributes = [];
  if (code !== void 0) {
    attributes.push({ name: "code", type: "mdxJsxAttribute", value: code });
  }
  return {
    attributes,
    children,
    name,
    type: "mdxJsxFlowElement"
  };
}
function createCodeExample(fence, preview) {
  const meta = fence.meta?.replace(PREVIEW_FLAG, " ").trim(), source = { ...fence, meta: meta || void 0 };
  return createElement(
    "CodeExample",
    [source, createElement("CodeExample.Preview", preview)],
    fence.value
  );
}
function createTransformer(parse) {
  return (tree) => {
    const imported = /* @__PURE__ */ new Set();
    tree.children = dedupeImports(tree.children, imported);
    visit(tree, "code", (node, index, parent) => {
      if (!parent || index === void 0 || !isPreviewFence(node)) {
        return void 0;
      }
      const preview = parse(node.value), siblings = parent.children;
      if (!isRoot(preview)) {
        return void 0;
      }
      siblings[index] = createCodeExample(node, dedupeImports(unwrapParagraphs(preview), imported));
      return [SKIP, index + 1];
    });
  };
}
function remarkCodePreview() {
  return createTransformer(this.parse.bind(this));
}

// src/features/markdown-full/utils/mdx-headings.ts
import GithubSlugger from "github-slugger";
import { toString as nodeToString } from "mdast-util-to-string";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import { unified } from "unified";
import { visit as visit2 } from "unist-util-visit";
function remarkHeadingIds({ onHeading } = {}) {
  return (tree) => {
    const slugger = new GithubSlugger();
    visit2(tree, "heading", (node) => {
      const text = nodeToString(node), id = slugger.slug(text), data = node.data ?? {};
      node.data = { ...data, hProperties: { ...data.hProperties, id } };
      onHeading?.({ id, level: node.depth, text });
    });
  };
}
function extractMdxHeadings(content) {
  const headings = [], processor = unified().use(remarkParse).use(remarkGfm).use(remarkHeadingIds, {
    onHeading: (heading) => headings.push(heading)
  });
  processor.runSync(processor.parse(content));
  return headings;
}

// src/features/markdown-full/utils/compile-mdx.ts
async function compileMdxDocument(context, document, { remarkPlugins = [], ...options } = {}) {
  const mdx = await compileMDX(context, document, {
    ...options,
    remarkPlugins: [remarkGfm2, remarkHeadingIds, remarkCodePreview, ...remarkPlugins]
  });
  return { headings: extractMdxHeadings(document.content), mdx };
}

// content-collections.ts
function isEsm2(node) {
  return typeof node === "object" && node !== null && "type" in node && node.type === "mdxjsEsm";
}
function isMappedComponentImport({ source, specifiers }) {
  return Boolean(
    source?.value.startsWith("ixia-ui-react/") && specifiers?.length && specifiers.every(
      (specifier) => specifier.type === "ImportSpecifier" && /^[A-Z]/.test(specifier.local?.name ?? "")
    )
  );
}
function remarkLeanImports() {
  const iconEntry = fileURLToPath(import.meta.resolve("@phosphor-icons/react"));
  return (tree) => {
    visit3(tree, "mdxjsEsm", (node, index, parent) => {
      if (!isEsm2(node)) {
        return void 0;
      }
      const estree = node.data?.estree;
      if (!estree) {
        return void 0;
      }
      estree.body = estree.body.flatMap((statement) => {
        if (statement.type === "ImportDeclaration" && isMappedComponentImport(statement)) {
          return [];
        }
        if (statement.type !== "ImportDeclaration" || statement.source?.value !== "@phosphor-icons/react") {
          return [statement];
        }
        const { specifiers } = statement;
        if (!specifiers?.length || specifiers.some(
          (specifier) => specifier.type !== "ImportSpecifier" || !specifier.imported?.name.endsWith("Icon") || specifier.imported.name.length <= 4
        )) {
          return [
            {
              ...statement,
              source: { ...statement.source, raw: JSON.stringify(iconEntry), value: iconEntry }
            }
          ];
        }
        const imports = [];
        for (const specifier of specifiers) {
          const name = specifier.imported?.name;
          if (!name) {
            throw new Error("Expected a named Phosphor icon import");
          }
          const entry = fileURLToPath(
            import.meta.resolve(`@phosphor-icons/react/${name.slice(0, -4)}`)
          );
          imports.push({
            ...statement,
            source: { ...statement.source, raw: JSON.stringify(entry), value: entry },
            specifiers: [specifier]
          });
        }
        return imports;
      });
      if (estree.body.length === 0 && parent && index !== void 0) {
        ;
        parent.children.splice(index, 1);
        return index;
      }
      return void 0;
    });
  };
}
function defineDocsCollection(collection) {
  const { name, locale, folder, schema } = collection;
  return defineCollection({
    directory: `${CONTENT_DIR}/${locale}/${folder}`,
    include: "*.mdx",
    name,
    schema,
    transform: async (document, context) => ({
      ...document,
      ...await compileMdxDocument(context, document, compileOptions),
      slug: document._meta.path
    })
  });
}
var CONTENT_DIR = "src/features/docs/content";
var compileOptions = {
  cwd: process.cwd(),
  rehypePlugins: [highlightRehype],
  remarkPlugins: [remarkLeanImports]
};
var PAGE_CATEGORIES = ["Component", "Overview", "Styling"];
var pageSchema = z.object({
  category: z.enum(PAGE_CATEGORIES),
  content: z.string(),
  description: z.string(),
  order: z.number().optional(),
  title: z.string()
});
var componentPages = defineDocsCollection({
  folder: "components",
  locale: "en",
  name: "componentPages",
  schema: pageSchema.extend({
    baseUI: z.string().optional(),
    source: z.string().optional(),
    storybook: z.string().optional()
  })
});
var componentPagesJa = defineDocsCollection({
  folder: "components",
  locale: "ja",
  name: "componentPagesJa",
  schema: pageSchema.extend({
    baseUI: z.string().optional(),
    source: z.string().optional(),
    storybook: z.string().optional()
  })
});
var stylingPages = defineDocsCollection({
  folder: "styling",
  locale: "en",
  name: "stylingPages",
  schema: pageSchema
});
var stylingPagesJa = defineDocsCollection({
  folder: "styling",
  locale: "ja",
  name: "stylingPagesJa",
  schema: pageSchema
});
var overviewPages = defineDocsCollection({
  folder: "overview",
  locale: "en",
  name: "overviewPages",
  schema: pageSchema
});
var overviewPagesJa = defineDocsCollection({
  folder: "overview",
  locale: "ja",
  name: "overviewPagesJa",
  schema: pageSchema
});
var config = defineConfig({
  content: [
    componentPages,
    componentPagesJa,
    stylingPages,
    stylingPagesJa,
    overviewPages,
    overviewPagesJa
  ]
});
var content_collections_default = config;
export {
  content_collections_default as default,
  pageSchema
};
