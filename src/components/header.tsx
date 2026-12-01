import { BookIcon, LegoIcon, NoteIcon } from '@phosphor-icons/react/dist/ssr'
import { Link } from '@tanstack/react-router'
import { Button } from 'ixia-ui-react/button'
import { Icon } from 'ixia-ui-react/icon'
import { NavigationMenu } from 'ixia-ui-react/navigation-menu'
import { SiteHeader } from 'ixia-ui-react/site-header'
import { cn } from 'ixia-ui-react/utils'

import { ColorPaletteSelect } from '../features/color-palette/components/color-palette-select'
import { GithubLink } from './github-link'
import { LanguageSelect } from './language-select'
import { NPMLink } from './npm-link'
import { ThemeSelect } from './theme-select'

type HeaderProps = React.ComponentProps<'div'>

export function Header({ className, children, ref, ...props }: HeaderProps) {
  return (
    <SiteHeader className={cn('', className)} ref={ref} {...props}>
      {children}
      <SiteHeader.Group>
        <Link aria-label="Ixia UI home" to="/">
          <SiteHeader.Title>Ixia</SiteHeader.Title>
        </Link>
      </SiteHeader.Group>
      <SiteHeader.Group position="center">
        <NavigationMenu>
          <NavigationMenu.List>
            <NavigationMenu.Item>
              <NavigationMenu.Trigger>
                <BookIcon />
                Docs
                <NavigationMenu.Icon>
                  <Icon name="chevronDown" />
                </NavigationMenu.Icon>
              </NavigationMenu.Trigger>
              <NavigationMenu.Content>
                <Link to="/docs/overview/$slug" params={{ slug: 'introduction' }}>
                  <NavigationMenu.ContentLink>
                    <span className="style-text-default-0">Introduction</span>
                    <p className="style-text-prose--1 text-on-surface-variant">
                      Learn the basics of Ixia UI and how to get started with it.
                    </p>
                  </NavigationMenu.ContentLink>
                </Link>
                <Link to="/docs/components">
                  <NavigationMenu.ContentLink>
                    <span className="style-text-default-0">Components</span>
                    <p className="style-text-prose--1 text-on-surface-variant">
                      Browse components, examples, and API details.
                    </p>
                  </NavigationMenu.ContentLink>
                </Link>
              </NavigationMenu.Content>
            </NavigationMenu.Item>
            <NavigationMenu.Item>
              <Link to="/playground">
                <Button tone="neutral" variant="ghost">
                  <LegoIcon />
                  Playground
                </Button>
              </Link>
            </NavigationMenu.Item>
            <NavigationMenu.Item>
              <Link to="/releases">
                <Button tone="neutral" variant="ghost">
                  <NoteIcon />
                  Releases
                </Button>
              </Link>
            </NavigationMenu.Item>
          </NavigationMenu.List>
          <NavigationMenu.Popup />
        </NavigationMenu>
      </SiteHeader.Group>
      <SiteHeader.Group position="end">
        <div className="flex items-center gap-2xs max-md:hidden">
          <GithubLink aria-label="Ixia UI on GitHub" />
          <NPMLink />
          <SiteHeader.Separator />
        </div>
        <ColorPaletteSelect />
        <ThemeSelect />
        <LanguageSelect />
      </SiteHeader.Group>
    </SiteHeader>
  )
}
