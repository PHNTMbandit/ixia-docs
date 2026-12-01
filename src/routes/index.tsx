import {
  ArrowRightIcon,
  CubeIcon,
  DevicesIcon,
  FlowArrowIcon,
  PaletteIcon,
  ShieldCheckIcon,
  TextAaIcon,
} from "@phosphor-icons/react/dist/ssr";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Alert } from "ixia-ui-react/alert";
import { Avatar } from "ixia-ui-react/avatar";
import { Badge } from "ixia-ui-react/badge";
import { BentoBox } from "ixia-ui-react/bento-box";
import { Button } from "ixia-ui-react/button";
import { IconContainer } from "ixia-ui-react/icon-container";
import { Meter } from "ixia-ui-react/meter";
import { Switch } from "ixia-ui-react/switch";

import { docsHead } from "@/features/docs/utils/seo";

export const Route = createFileRoute("/")({
    component: Home,
    head: () =>
      docsHead({
        description:
          "A TypeScript-first React component library built on Base UI and Tailwind CSS 4, with semantic design tokens, six color palettes, and light and dark themes.",
      }),
  }),
  FEATURES = [
    {
      description:
        "Interactive components wrap Base UI primitives, so keyboard support, focus management, and ARIA wiring come from a dedicated accessibility layer.",
      icon: ShieldCheckIcon,
      title: "Built on Base UI",
    },
    {
      description:
        "Colors are named by intent — brand, neutral, error — and every component reads them through CSS variables you can override.",
      icon: CubeIcon,
      title: "Semantic design tokens",
    },
    {
      description:
        "Six built-in palettes and light, dark, or system color schemes, switchable at runtime with a single attribute.",
      icon: PaletteIcon,
      title: "Themeable by default",
    },
    {
      description:
        "Compound components such as Dialog, Select, and Sidebar expose each part, so you control layout without forking the library.",
      icon: FlowArrowIcon,
      title: "Composable APIs",
    },
    {
      description:
        "Every component and hook ships with type declarations, and variant props are typed unions you can autocomplete.",
      icon: TextAaIcon,
      title: "TypeScript-first",
    },
    {
      description:
        "Fluid spacing and type scales adapt between mobile and desktop without breakpoint-specific overrides.",
      icon: DevicesIcon,
      title: "Responsive tokens",
    },
  ];

function Showcase() {
  return (
    <div className="grid gap-sm sm:grid-cols-2">
      <div className="h-[200px]">
        <BentoBox className="h-full">
          <BentoBox.Header>
            <BentoBox.Title>Storage</BentoBox.Title>
            <BentoBox.Description>42 GB of 100 GB used</BentoBox.Description>
          </BentoBox.Header>
          <BentoBox.Content>
            <Meter aria-label="Storage used" orientation="horizontal" value={42}>
              <Meter.Track>
                <Meter.Indicator />
              </Meter.Track>
            </Meter>
          </BentoBox.Content>
        </BentoBox>
      </div>
      <div className="h-[200px]">
        <BentoBox className="h-full">
          <BentoBox.Header>
            <BentoBox.Title>Team</BentoBox.Title>
            <BentoBox.Description>3 members online</BentoBox.Description>
          </BentoBox.Header>
          <BentoBox.Content className="flex items-center gap-xs">
            <Avatar>
              <Avatar.Fallback>AK</Avatar.Fallback>
            </Avatar>
            <Avatar>
              <Avatar.Fallback>JM</Avatar.Fallback>
            </Avatar>
            <Badge tone="success" variant="soft">
              Active
            </Badge>
          </BentoBox.Content>
        </BentoBox>
      </div>
      <div className="sm:col-span-2">
        <Alert tone="success">
          <Alert.Title>Deployment complete</Alert.Title>
          <Alert.Description>Version 2.4.0 is live in production.</Alert.Description>
        </Alert>
      </div>
      <div className="flex flex-wrap items-center gap-sm sm:col-span-2">
        <Button>Publish</Button>
        <Button tone="neutral" variant="outline">
          Preview
        </Button>
        <Switch defaultChecked>Email alerts</Switch>
      </div>
    </div>
  );
}

function Home() {
  return (
    <div className="mx-auto flex w-full max-w-[1180px] flex-col gap-3xl px-md py-2xl md:px-xl">
      <section className="grid items-center gap-2xl lg:grid-cols-[1.1fr_1fr]">
        <div className="flex flex-col items-start gap-md">
          <Badge size="medium" tone="brand" variant="soft" className="h-sm">
            React 19 · Tailwind CSS 4 · Base UI
          </Badge>
          <h1 className="style-text-strong-5 text-balance text-on-surface">
            React components for polished product interfaces
          </h1>
          <p className="max-w-[560px] style-text-prose-1 text-pretty text-on-surface-variant">
            Ixia UI is a TypeScript-first component library with accessible interaction patterns,
            composable parts, and a semantic token system you can adapt to your brand.
          </p>
          <div className="flex flex-wrap gap-sm">
            <Button nativeButton={false} render={<Link to="/docs" />} size="large">
              Get started
              <ArrowRightIcon aria-hidden />
            </Button>
            <Button
              nativeButton={false}
              render={<Link to="/docs/components" />}
              size="large"
              tone="neutral"
              variant="outline"
            >
              Browse components
            </Button>
          </div>
        </div>
        <Showcase />
      </section>

      <section aria-labelledby="features-title" className="flex flex-col gap-lg">
        <div className="flex flex-col gap-xs">
          <h2 className="style-text-strong-3 text-on-surface" id="features-title">
            A design system, not just a component list
          </h2>
          <p className="max-w-[640px] style-text-prose-0 text-on-surface-variant">
            Components, tokens, and themes are designed together, so custom UI you build with the
            same utilities looks like it belongs.
          </p>
        </div>
        <ul className="grid gap-sm sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <li
              key={feature.title}
              className="flex flex-col gap-sm rounded-xl border border-border bg-surface p-md"
            >
              <IconContainer aria-hidden size="small" tone="brand">
                <feature.icon weight="duotone" />
              </IconContainer>
              <h3 className="style-text-strong-0 text-on-surface">{feature.title}</h3>
              <p className="style-text-prose--1 text-on-surface-variant">{feature.description}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col items-start gap-sm rounded-2xl border border-border bg-surface p-xl">
        <h2 className="style-text-strong-2 text-on-surface">Render your first component</h2>
        <p className="max-w-[600px] style-text-prose-0 text-on-surface-variant">
          Install the package, import one stylesheet, and start composing. The installation guide
          covers Tailwind CSS setup, providers, and server rendering.
        </p>
        <Button
          nativeButton={false}
          render={<Link to="/docs/overview/$slug" params={{ slug: "quick-start" }} />}
        >
          Read the installation guide
          <ArrowRightIcon aria-hidden />
        </Button>
      </section>
    </div>
  );
}
