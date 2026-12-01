import type { Icon } from '@phosphor-icons/react'
import {
  BookOpenIcon,
  BooksIcon,
  CubeIcon,
  MoonIcon,
  PaintBrushIcon,
  PaletteIcon,
  RocketIcon,
  SmileyIcon,
  StackIcon,
  TextAaIcon,
} from '@phosphor-icons/react/dist/ssr'
import type { LinkOptions } from '@tanstack/react-router'

interface NavLink {
  label: string
  icon: Icon
  linkOptions: LinkOptions
}

interface ExternalNavLink {
  label: string
  href: string
}

const overviewLinks: NavLink[] = [
    {
      icon: BookOpenIcon,
      label: 'Introduction',
      linkOptions: {
        activeOptions: { exact: true },
        params: { slug: 'introduction' },
        to: '/docs/overview/$slug',
      },
    },
    {
      icon: RocketIcon,
      label: 'Quick Start',
      linkOptions: { params: { slug: 'quick-start' }, to: '/docs/overview/$slug' },
    },
    {
      icon: StackIcon,
      label: 'Frameworks',
      linkOptions: { params: { slug: 'frameworks' }, to: '/docs/overview/$slug' },
    },
    {
      icon: BooksIcon,
      label: 'Design Principles',
      linkOptions: { params: { slug: 'design-principles' }, to: '/docs/overview/$slug' },
    },
    {
      icon: CubeIcon,
      label: 'Components',
      linkOptions: { activeOptions: { exact: true }, to: '/docs/components' },
    },
  ],
  stylingLinks: NavLink[] = [
    {
      icon: PaintBrushIcon,
      label: 'Colors',
      linkOptions: { params: { slug: 'colors' }, to: '/docs/styling/$slug' },
    },
    {
      icon: PaletteIcon,
      label: 'Theming',
      linkOptions: { params: { slug: 'theming' }, to: '/docs/styling/$slug' },
    },
    {
      icon: MoonIcon,
      label: 'Dark Mode',
      linkOptions: { params: { slug: 'dark-mode' }, to: '/docs/styling/$slug' },
    },
    {
      icon: SmileyIcon,
      label: 'Iconography',
      linkOptions: { params: { slug: 'iconography' }, to: '/docs/styling/$slug' },
    },
    {
      icon: TextAaIcon,
      label: 'Typography',
      linkOptions: { params: { slug: 'typography' }, to: '/docs/styling/$slug' },
    },
  ],
  resourceLinks: ExternalNavLink[] = [
    { href: 'https://github.com/PHNTMbandit/ixia-ui-react', label: 'GitHub' },
    { href: 'https://www.npmjs.com/package/ixia-ui-react', label: 'npm' },
    { href: 'https://github.com/PHNTMbandit/ixia-ui-react/releases', label: 'Changelog' },
    {
      href: 'https://www.chromatic.com/library?appId=6a7fca830b3d8b6d0f981f9a&branch=main',
      label: 'Chromatic',
    },
    { href: 'https://main--6a7fca830b3d8b6d0f981f9a.chromatic.com', label: 'Storybook' },
    {
      href: 'https://github.com/PHNTMbandit/ixia-ui-react/blob/main/CONTRIBUTING.md',
      label: 'Contributing',
    },
    {
      href: 'https://github.com/PHNTMbandit/ixia-ui-react/blob/main/LICENSE',
      label: 'License',
    },
    { href: 'https://github.com/sponsors/PHNTMbandit', label: 'Sponsor' },
  ]

export { overviewLinks, resourceLinks, stylingLinks }
export type { ExternalNavLink, NavLink }
