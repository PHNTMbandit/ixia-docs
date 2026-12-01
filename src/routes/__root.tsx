import type { QueryClient } from "@tanstack/react-query";
import {
  HeadContent,
  ScriptOnce,
  Scripts,
  createRootRouteWithContext,
} from "@tanstack/react-router";
import { DrawerProvider } from "ixia-ui-react/drawer";
import { ToastProvider } from "ixia-ui-react/toast";

import { Header } from "@/components/header";
import {
  ColorPaletteProvider,
  getColorPaletteScript,
  getInitialColorPalette,
} from "@/features/color-palette/hooks/use-color-palette";
import { HighlightTheme } from "@/features/highlight";
import { ThemeProvider } from "@/hooks/use-theme";
import { getLocale } from "@/paraglide/runtime";

import appCss from "../styles/input.css?url";

export interface MyRouterContext {
  queryClient: QueryClient;
}

// oxlint-disable-next-line sort-keys -- Router requires loader before head.
export const Route = createRootRouteWithContext<MyRouterContext>()({
  beforeLoad: async () => {
    if (typeof document !== "undefined") {
      document.documentElement.setAttribute("lang", getLocale());
    }
  },

  loader: () => ({ colorPalette: getInitialColorPalette() }),
  head: () => ({
    links: [
      {
        href: appCss,
        rel: "stylesheet",
      },
    ],
    meta: [
      {
        charSet: "utf8",
      },
      {
        content: "width=device-width, initial-scale=1",
        name: "viewport",
      },
      {
        title: "Ixia UI — React components for polished product interfaces",
      },
      {
        content:
          "Ixia UI is a TypeScript-first React component library built on Base UI and Tailwind CSS 4, with semantic design tokens, color palettes, and light and dark themes.",
        name: "description",
      },
    ],
  }),
  shellComponent: RootDocument,
});

function RootDocument({ children }: { children: React.ReactNode }) {
  const { colorPalette } = Route.useLoaderData();

  return (
    <html data-brand={colorPalette} lang={getLocale()} suppressHydrationWarning>
      <head>
        <HeadContent />
        <HighlightTheme />
        <ScriptOnce>{getColorPaletteScript(colorPalette)}</ScriptOnce>
      </head>
      <body className="h-screen w-full">
        <ThemeProvider defaultTheme="system" storageKey="theme">
          <ColorPaletteProvider initialPalette={colorPalette}>
            <DrawerProvider>
              <ToastProvider>
                <main className="flex h-dvh min-w-0 flex-col overflow-hidden">
                  <Header />
                  <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-auto">
                    {children}
                  </div>
                </main>
              </ToastProvider>
            </DrawerProvider>
          </ColorPaletteProvider>
        </ThemeProvider>
        <Scripts />
      </body>
    </html>
  );
}
