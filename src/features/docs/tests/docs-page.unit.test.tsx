import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { allComponentPages, allComponentPagesJas, allStylingPages } from 'content-collections'
// oxlint-disable-next-line vitest/no-importing-vitest-globals -- Explicit imports provide types.
import { describe, expect, it, vi } from 'vite-plus/test'

import { ContentPage } from '../../content-page'
import { DocsPageContent, DocsPageTableOfContents, docsPageLink } from '../components/page'

function MockLink({
  to,
  params,
  children,
  ...props
}: React.ComponentProps<'a'> & {
  to: string
  params?: { slug: string }
}) {
  return (
    <a href={to.replace('$slug', params?.slug ?? '')} {...props}>
      {children}
    </a>
  )
}

// oxlint-disable-next-line vitest/prefer-import-in-mock -- The mock only needs the Link contract.
vi.mock('@tanstack/react-router', () => ({ Link: MockLink }))

function renderComponentDoc(slug: string) {
  const page = allComponentPages.find((item) => item.slug === slug)
  if (!page) {
    throw new Error(`The ${slug} page is required for this test.`)
  }
  return render(<DocsPageContent code={page.mdx} />)
}

function getDocExample(heading: string) {
  const example = screen.getByRole('heading', { level: 2, name: heading }).nextElementSibling
    ?.nextElementSibling
  if (!(example instanceof HTMLElement)) {
    throw new Error(`The ${heading} example is required for this test.`)
  }
  return example
}

describe('docs page wiring', () => {
  it('keeps the Button Group API table scrollable on narrow screens', () => {
    expect.hasAssertions()
    renderComponentDoc('button-group')

    for (const table of screen.getAllByRole('table')) {
      expect(table.parentElement).toHaveClass('overflow-x-auto')
    }
  })

  it.each([
    ['en', allComponentPages, ['Sizes', 'Disabled Buttons', 'Mixed Styles', 'Save', 'Discard']],
    [
      'ja',
      allComponentPagesJas,
      ['サイズ', '無効なボタン', 'スタイルの組み合わせ', '保存', '破棄'],
    ],
  ] as const)(
    'renders Button Group sizes, disabled buttons, and mixed styles in %s',
    (_locale, pages, [sizesHeading, disabledHeading, mixedHeading, save, discard]) => {
      expect.hasAssertions()
      const page = pages.find((item) => item.slug === 'button-group')
      if (!page) {
        throw new Error('The Button Group page is required for this test.')
      }

      render(<DocsPageContent code={page.mdx} />)

      const sizes = [
          ...getDocExample(sizesHeading).querySelectorAll<HTMLButtonElement>(
            '[data-slot="code-block-window"] button',
          ),
        ],
        disabled = [
          ...getDocExample(disabledHeading).querySelectorAll<HTMLButtonElement>(
            '[data-slot="code-block-window"] button',
          ),
        ],
        mixed = within(getDocExample(mixedHeading))
      expect(sizes.map((button) => button.dataset.size)).toStrictEqual([
        'extraSmall',
        'extraSmall',
        'small',
        'small',
        'medium',
        'medium',
        'large',
        'large',
      ])
      expect(disabled.map((button) => button.hasAttribute('disabled'))).toStrictEqual([
        false,
        true,
        false,
        true,
        true,
      ])
      expect(mixed.getByRole('button', { name: save })).toHaveClass('bg-neutral-container')
      expect(mixed.getByRole('button', { name: discard })).toHaveClass('text-error-on-surface')
    },
  )

  it.each([
    ['en', allComponentPages, ['Divider', 'Text', 'Amount']],
    ['ja', allComponentPagesJas, ['ディバイダー', 'テキスト', '金額']],
  ] as const)(
    'renders Button Group dividers and text in %s',
    (_locale, pages, [dividerHeading, textHeading, amount]) => {
      expect.hasAssertions()
      const page = pages.find((item) => item.slug === 'button-group')
      if (!page) {
        throw new Error('The Button Group page is required for this test.')
      }

      render(<DocsPageContent code={page.mdx} />)

      expect(
        within(getDocExample(dividerHeading))
          .getAllByRole('separator')
          .map((divider) => divider.getAttribute('aria-orientation')),
      ).toStrictEqual(['vertical', 'horizontal'])
      expect(screen.getByLabelText(amount)).toHaveValue('10')
      expect(
        within(getDocExample(textHeading))
          .getByText(amount)
          .closest('[data-slot="button-group-text"]')?.tagName,
      ).toBe('LABEL')
    },
  )

  it.each([
    ['en', allComponentPages, 'Icons'],
    ['ja', allComponentPagesJas, 'アイコン'],
  ] as const)('renders Button Group icon examples and code in %s', (_locale, pages, heading) => {
    expect.hasAssertions()
    const page = pages.find((item) => item.slug === 'button-group')
    if (!page) {
      throw new Error('The Button Group page is required for this test.')
    }

    expect(page.mdx.length).toBeLessThan(100_000)
    render(<DocsPageContent code={page.mdx} />)

    const example = getDocExample(heading)
    expect(example.querySelectorAll('[data-slot="code-block-window"] button svg')).toHaveLength(4)
    expect(
      example.querySelectorAll('[data-slot="code-block-window"] button[data-icon-only]'),
    ).toHaveLength(2)
    fireEvent.click(within(example).getByRole('tab', { name: 'Code' }))
    expect(example).toHaveTextContent(
      "import { ArrowClockwiseIcon, ArrowCounterClockwiseIcon, MinusIcon, PlusIcon } from '@phosphor-icons/react';",
    )
  })

  it.each([
    ['en', allComponentPages, ['More', 'Schedule', 'Save as draft']],
    ['ja', allComponentPagesJas, ['その他', '公開を予約', '下書きとして保存']],
  ] as const)(
    'opens and closes the Button Group split menu in %s',
    async (_locale, pages, [more, schedule, draft]) => {
      expect.hasAssertions()
      const page = pages.find((item) => item.slug === 'button-group')
      if (!page) {
        throw new Error('The Button Group page is required for this test.')
      }

      render(<DocsPageContent code={page.mdx} />)

      fireEvent.click(screen.getByRole('button', { name: more }))
      const item = await screen.findByRole('menuitem', { name: schedule })
      expect(item).toBeVisible()
      expect(screen.getByRole('menuitem', { name: draft })).toBeVisible()
      fireEvent.click(item)
      await waitFor(() => {
        expect(screen.queryByRole('menuitem', { name: schedule })).not.toBeInTheDocument()
      })
    },
  )

  it.each([
    ['en', allComponentPages, ['Home', 'Components', 'Breadcrumb']],
    ['ja', allComponentPagesJas, ['ホーム', 'コンポーネント', 'パンくずリスト']],
  ] as const)(
    'renders Breadcrumb previews in %s',
    (_locale, pages, [home, currentPage, collapsedPage]) => {
      expect.hasAssertions()
      const page = pages.find((item) => item.slug === 'breadcrumb')
      if (!page) {
        throw new Error('The Breadcrumb page is required for this test.')
      }

      render(<DocsPageContent code={page.mdx} />)

      const [usage, collapsed, customSeparator] = screen.getAllByRole('navigation')
      expect(within(usage).getByText(home)).toBeVisible()
      expect(within(usage).getByText(currentPage)).toBeVisible()
      expect(within(collapsed).getByText(home)).toBeVisible()
      expect(within(collapsed).getByText(collapsedPage)).toBeVisible()
      expect(within(customSeparator).getAllByText('·')).toHaveLength(2)
    },
  )

  it.each([
    ['en', allComponentPages, ['Workspace', 'Projects']],
    ['ja', allComponentPagesJas, ['ワークスペース', 'プロジェクト']],
  ] as const)(
    'reveals the collapsed Breadcrumb locations in %s',
    async (_locale, pages, [workspace, projects]) => {
      expect.hasAssertions()
      const page = pages.find((item) => item.slug === 'breadcrumb')
      if (!page) {
        throw new Error('The Breadcrumb page is required for this test.')
      }

      render(<DocsPageContent code={page.mdx} />)

      const [, collapsed] = screen.getAllByRole('navigation'),
        trigger = within(collapsed).getByRole('button')
      expect(screen.queryByText(workspace, { exact: true })).not.toBeInTheDocument()
      fireEvent.click(trigger)
      await expect(screen.findByText(workspace, { exact: true })).resolves.toBeVisible()
      expect(screen.getByText(projects, { exact: true })).toBeVisible()
      fireEvent.click(trigger)
      await waitFor(() => {
        expect(screen.queryByText(workspace, { exact: true })).not.toBeInTheDocument()
      })
      fireEvent.keyDown(trigger, { code: 'Enter', key: 'Enter' })
      await expect(screen.findByText(workspace, { exact: true })).resolves.toBeVisible()
    },
  )

  it.each([
    ['toggle', 'Save for later'],
    ['tooltip', 'Plan and invoices'],
    ['table', 'Notebook'],
  ])('renders the %s preview without bundling the UI into the document', (slug, label) => {
    expect.hasAssertions()
    renderComponentDoc(slug)
    expect(screen.getByText(label, { exact: true })).toBeVisible()
  })

  it.each([
    ['dropzone', 'maxFilesErrorLabel', `\${maxFiles}`],
    ['input', 'filesSelectedLabel', `\${count}`],
  ])('renders default label templates as code on the %s page', (slug, prop, expression) => {
    expect.hasAssertions()
    renderComponentDoc(slug)
    expect(screen.getByRole('row', { name: new RegExp(prop) })).toHaveTextContent(expression)
  })

  it('renders the button examples with switchable code and live previews', () => {
    expect.hasAssertions()
    const page = allComponentPages.find((item) => item.slug === 'button')
    if (!page) {
      throw new Error('The button page is required for this test.')
    }
    render(<DocsPageContent code={page.mdx} />)

    const importBlock = screen.getByRole('heading', {
        level: 2,
        name: 'Import',
      }).nextElementSibling,
      variantTabs = within(getDocExample('Variants')).getByRole('tablist')
    if (!importBlock) {
      throw new Error('The button import and variants example are required.')
    }

    expect(importBlock).toHaveTextContent("import { Button } from 'ixia-ui-react/button'")
    expect(importBlock.querySelector('[role="tablist"]')).toBeNull()
    expect(screen.getByRole('button', { name: 'Fill' }).closest('p')).toBeNull()
    fireEvent.click(within(variantTabs).getByRole('tab', { name: 'Code' }))
    expect(document.body).toHaveTextContent('<Button variant="fill">Fill</Button>')
    fireEvent.click(within(variantTabs).getByRole('tab', { name: 'Preview' }))
    expect(screen.getByRole('button', { name: 'Fill' })).toBeInTheDocument()
  })

  it.each([
    [
      'en',
      allComponentPages,
      [
        'Cloud storage',
        'Small',
        'Very high',
        'Bento Grid',
        'Weekly activity',
        'Focus time',
        'Completed tasks',
      ],
    ],
    [
      'ja',
      allComponentPagesJas,
      [
        'クラウドストレージ',
        '小',
        '最も高い',
        'Bento グリッド',
        '今週のアクティビティ',
        '集中時間',
        '完了したタスク',
      ],
    ],
  ] as const)(
    'renders the Bento Box composition and variants in %s',
    (_locale, pages, [title, smallLabel, elevationLabel, gridHeading, activity, focus, tasks]) => {
      expect.hasAssertions()
      const page = pages.find((item) => item.slug === 'bento-box')
      if (!page) {
        throw new Error('The Bento Box page is required for this test.')
      }
      render(<DocsPageContent code={page.mdx} />)

      const storage = screen.getByText(title)
      expect(storage.closest('[data-size]')?.querySelector('svg')).toBeVisible()
      expect(screen.getByText(smallLabel)).toBeVisible()
      expect(screen.getByText(elevationLabel)).toBeVisible()

      const example = screen.getByRole('heading', { name: gridHeading }).nextElementSibling
        ?.nextElementSibling?.nextElementSibling
      if (!(example instanceof HTMLElement)) {
        throw new Error('The Bento grid example is required.')
      }
      for (const label of [activity, focus, tasks]) {
        const tile = within(example).getByText(label).closest('[data-size]')
        expect(tile).toBeVisible()
        expect(tile?.querySelector('svg')).toBeInTheDocument()
      }
      fireEvent.click(within(example).getByRole('tab', { name: 'Code' }))
      expect(example).toHaveTextContent(
        "import { ChartBarIcon, CheckCircleIcon, TimerIcon } from '@phosphor-icons/react';",
      )
      fireEvent.click(within(example).getByRole('tab', { name: 'Preview' }))
      expect(within(example).getByText(activity)).toBeVisible()
    },
  )

  it.each([
    [
      'en',
      allComponentPages,
      [
        'Cloud storage',
        'Weekly activity',
        'The sun setting behind rolling hills',
        'Make room for ideas.',
      ],
    ],
    [
      'ja',
      allComponentPagesJas,
      ['クラウドストレージ', '今週のアクティビティ', '丘に沈む太陽', 'アイデアを広げる場所。'],
    ],
  ] as const)(
    'composes the Bento Box grid, meter, and image overlay in %s',
    (_locale, pages, [storage, activity, imageLabel, overlayTitle]) => {
      expect.hasAssertions()
      const page = pages.find((item) => item.slug === 'bento-box')
      if (!page) {
        throw new Error('The Bento Box page is required for this test.')
      }
      render(<DocsPageContent code={page.mdx} />)

      const storageTile = screen.getByText(storage).closest('[data-size]'),
        wideTile = screen.getByText(activity).closest('[data-size]'),
        // oxlint-disable-next-line prefer-destructuring
        image = screen.getAllByAltText(imageLabel)[0],
        imageTile = image.closest('[data-size]'),
        overlay = screen
          .getAllByText(overlayTitle)[0]
          .closest<HTMLElement>('[data-slot=bento-box-overlay]')
      if (!imageTile || !overlay) {
        throw new Error('The Bento Box image and overlay are required.')
      }

      expect(storageTile?.querySelector('[data-indicator]')).toBeInTheDocument()
      expect(wideTile).toHaveClass('col-span-full')
      expect(image).toHaveAttribute('src', 'https://picsum.photos/seed/bento-1/800/500')
      expect(imageTile).toContainElement(overlay)
    },
  )

  it.each([
    ['en', allComponentPages, ['Verified', 'Icon Only']],
    ['ja', allComponentPagesJas, ['確認済み', 'アイコンのみ']],
  ] as const)(
    'renders badge previews with inline labels and icon-only badges in %s',
    (_locale, pages, [label, iconOnlyHeading]) => {
      expect.hasAssertions()
      const page = pages.find((item) => item.slug === 'badge')
      if (!page) {
        throw new Error('The badge page is required for this test.')
      }
      render(<DocsPageContent code={page.mdx} />)

      expect(screen.getByText(label).closest('p')).toBeNull()

      const example = screen.getByRole('heading', { name: iconOnlyHeading }).nextElementSibling
        ?.nextElementSibling
      if (!(example instanceof HTMLElement)) {
        throw new Error('The icon-only badge example is required.')
      }
      const badges = example.querySelectorAll('div[data-icon-only]')
      expect(badges).toHaveLength(2)
      for (const badge of badges) {
        expect(badge.querySelector('svg')).toBeInTheDocument()
        expect(badge).not.toHaveAttribute('role')
      }
      fireEvent.click(within(example).getByRole('tab', { name: 'Code' }))
      expect(example).toHaveTextContent(
        "import { CheckCircleIcon, WarningIcon } from '@phosphor-icons/react';",
      )
    },
  )

  it.each([
    ['en', allComponentPages, ['Status Badges', 'Icon Fallback', 'Badge with an Icon']],
    [
      'ja',
      allComponentPagesJas,
      ['ステータスバッジ', 'アイコンのフォールバック', 'アイコン付きバッジ'],
    ],
  ] as const)(
    'renders every avatar badge tone and inline icon imports in %s',
    (_locale, pages, [tonesHeading, fallbackHeading, iconHeading]) => {
      expect.hasAssertions()
      const page = pages.find((item) => item.slug === 'avatar')
      if (!page) {
        throw new Error('The avatar page is required for this test.')
      }
      render(<DocsPageContent code={page.mdx} />)

      const tonesExample = screen.getByRole('heading', { name: tonesHeading }).nextElementSibling
        ?.nextElementSibling
      if (!tonesExample) {
        throw new Error('The avatar badge tones example is required.')
      }

      const badges = tonesExample.querySelectorAll('[data-slot="avatar-badge"]')
      expect(badges).toHaveLength(7)
      for (const [index, tone] of [
        'brand',
        'accent',
        'neutral',
        'error',
        'info',
        'success',
        'warning',
      ].entries()) {
        expect(badges[index]).toHaveClass(`bg-${tone}-default`)
      }

      for (const [heading, icon] of [
        [fallbackHeading, 'UserIcon'],
        [iconHeading, 'WarningIcon'],
      ]) {
        const example = screen.getByRole('heading', { name: heading }).nextElementSibling
          ?.nextElementSibling
        if (!(example instanceof HTMLElement)) {
          throw new Error('The avatar icon example is required.')
        }
        expect(example.querySelector('svg')).toBeInTheDocument()
        fireEvent.click(within(example).getByRole('tab', { name: 'Code' }))
        expect(example).toHaveTextContent(`import { ${icon} } from '@phosphor-icons/react'`)
      }
    },
  )

  it('renders accordion usage with icons and accessible subtitles', () => {
    expect.hasAssertions()
    renderComponentDoc('accordion')
    const account = screen.getByRole('button', { name: 'Account details Manage your profile' }),
      security = screen.getByRole('button', { name: 'Security Protect your account' })

    expect(account.querySelector('[data-slot="accordion-icon"] svg')).toHaveAttribute(
      'aria-hidden',
      'true',
    )
    expect(security.querySelector('[data-slot="accordion-icon"] svg')).toHaveAttribute(
      'aria-hidden',
      'true',
    )
    expect(account).toHaveAttribute('aria-expanded', 'true')
    fireEvent.click(security)
    expect(security).toHaveAttribute('aria-expanded', 'true')
  })

  it('renders accordion examples with single, multiple, and disabled items', () => {
    expect.hasAssertions()
    const { container } = renderComponentDoc('accordion'),
      account = screen.getByRole('button', { name: 'Account details Manage your profile' }),
      security = screen.getByRole('button', { name: 'Security Protect your account' }),
      email = screen.getByRole('button', { name: 'Email notifications' }),
      push = screen.getByRole('button', { name: 'Push notifications' })

    expect(container.querySelector('p div, p h3, p button')).toBeNull()
    expect(account).toHaveAttribute('aria-expanded', 'true')
    fireEvent.click(security)
    expect([account, security].map((item) => item.getAttribute('aria-expanded'))).toStrictEqual([
      'false',
      'true',
    ])
    fireEvent.click(email)
    fireEvent.click(email)
    expect([email, push].map((item) => item.getAttribute('aria-expanded'))).toStrictEqual([
      'true',
      'true',
    ])
    expect(screen.getByRole('button', { name: 'SMS notifications' })).toBeDisabled()
  })

  it('opens a named alert dialog and supports canceling or acknowledging it', async () => {
    expect.hasAssertions()
    renderComponentDoc('alert-dialog')
    fireEvent.click(screen.getByRole('button', { name: 'Review access' }))
    const dialog = await screen.findByRole('alertdialog', { name: 'Review workspace access' })

    expect(dialog).toHaveAccessibleDescription('Invited members can view shared projects.')
    fireEvent.click(within(dialog).getByRole('button', { name: 'Cancel' }))
    await waitFor(() => expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument())
    fireEvent.click(screen.getByRole('button', { name: 'Review access' }))
    fireEvent.click(await screen.findByRole('button', { name: 'I understand' }))
    await waitFor(() => expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument())
  })

  it('preserves the alert example and renders its working release-notes action', () => {
    expect.hasAssertions()
    renderComponentDoc('alert')
    const alert = screen.getByRole('status')
    expect(alert).toHaveClass('border-success-border')
    expect(within(alert).getByText('Deployment complete')).toBeInTheDocument()
    expect(
      within(alert).getByText(
        'Version 2.4.0 is live in production, and all deployment checks passed.',
      ),
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Release notes' })).toHaveAttribute('href', '/releases')
  })

  it('filters autocomplete suggestions while still accepting custom text', async () => {
    expect.hasAssertions()
    renderComponentDoc('autocomplete')
    const input = screen.getByRole('combobox', { name: 'Tag' })

    fireEvent.input(input, { inputType: 'insertText', target: { value: 'dev' } })
    const list = await screen.findByRole('listbox'),
      option = within(list).getByRole('option', { name: 'development' })
    expect(input).toHaveAttribute('aria-controls', list.id)
    fireEvent.click(option)
    expect(input).toHaveValue('development')
    fireEvent.input(input, { inputType: 'insertText', target: { value: 'custom tag' } })
    const empty = await screen.findByText('No tags found.'),
      emptyList = empty.parentElement?.querySelector('[role="listbox"]')
    expect(emptyList?.parentElement).toBe(empty.parentElement)
    expect(screen.queryByRole('option', { name: 'development' })).not.toBeInTheDocument()
    expect(input).toHaveValue('custom tag')
  })

  it('opens autocomplete suggestions from a named trigger', async () => {
    expect.hasAssertions()
    renderComponentDoc('autocomplete')
    fireEvent.click(screen.getByRole('button', { name: 'Show tags' }))
    const list = await screen.findByRole('listbox')
    expect(within(list).getByRole('option', { name: 'development' })).toBeVisible()
  })

  it('filters object-valued autocomplete suggestions in a listbox', async () => {
    expect.hasAssertions()
    renderComponentDoc('autocomplete')
    const input = screen.getByRole('combobox', { name: 'Issue type' })

    fireEvent.input(input, { inputType: 'insertText', target: { value: 'feature' } })
    const list = await screen.findByRole('listbox')
    fireEvent.click(within(list).getByRole('option', { name: 'New feature' }))
    expect(input).toHaveValue('New feature')
  })

  it('keeps typed text until an inline suggestion is chosen with the keyboard', async () => {
    expect.hasAssertions()
    renderComponentDoc('autocomplete')
    const input = screen.getByRole('combobox', { name: 'Complete a tag' })

    fireEvent.input(input, { inputType: 'insertText', target: { value: 'de' } })
    const list = await screen.findByRole('listbox')
    await within(list).findByRole('option', { name: 'design' })
    expect(input).toHaveValue('de')
    fireEvent.keyDown(input, { key: 'ArrowDown' })
    await waitFor(() => expect(input).toHaveValue('design'))
    fireEvent.keyDown(input, { key: 'Enter' })
    await waitFor(() => expect(screen.queryByRole('listbox')).not.toBeInTheDocument())
    expect(input).toHaveValue('design')
  })

  it('filters grouped autocomplete suggestions and accepts an object item', async () => {
    expect.hasAssertions()
    renderComponentDoc('autocomplete')
    const input = screen.getByRole('combobox', { name: 'Search grouped tags' })

    fireEvent.input(input, { inputType: 'insertText', target: { value: 'c' } })
    await expect(screen.findByRole('group', { name: 'Type' })).resolves.toBeVisible()
    expect(screen.getByRole('listbox')).toContainElement(
      screen.getByRole('group', { name: 'Component' }),
    )
    fireEvent.input(input, { inputType: 'insertText', target: { value: 'accordion' } })
    await screen.findByRole('option', { name: 'component: accordion' })
    await waitFor(() =>
      expect(screen.queryByRole('option', { name: 'feature' })).not.toBeInTheDocument(),
    )
    fireEvent.click(screen.getByRole('option', { name: 'component: accordion' }))
    expect(input).toHaveValue('component: accordion')
  })

  it('shows async autocomplete loading and accepts a movie matched by year', async () => {
    expect.hasAssertions()
    renderComponentDoc('autocomplete')
    const input = screen.getByRole('combobox', { name: 'Search movies' })

    fireEvent.input(input, { inputType: 'insertText', target: { value: '1999' } })
    await expect(screen.findByText('Searching...')).resolves.toBeVisible()
    expect(screen.queryByText('No matching movies.')).not.toBeInTheDocument()
    const list = await screen.findByRole('listbox'),
      option = await within(list).findByRole('option', { name: /The Matrix.*1999/ }),
      status = screen.getByText('2 results found')
    expect(status).toBeVisible()
    expect(status.parentElement).toBe(list.parentElement)
    fireEvent.click(option)
    expect(input).toHaveValue('The Matrix')
  })

  it('renders Japanese autocomplete examples and localized async feedback', async () => {
    expect.hasAssertions()
    const page = allComponentPagesJas.find((item) => item.slug === 'autocomplete')
    if (!page) {
      throw new Error('The Japanese autocomplete page is required for this test.')
    }
    render(<DocsPageContent code={page.mdx} />)

    expect(screen.getByRole('combobox', { name: 'タグ' })).toBeVisible()
    const input = screen.getByRole('combobox', { name: '映画を検索' })
    fireEvent.input(input, { inputType: 'insertText', target: { value: '1999' } })
    await expect(screen.findByText('検索中...')).resolves.toBeVisible()
    await expect(screen.findByText('2 件見つかりました')).resolves.toBeVisible()
    fireEvent.input(input, { inputType: 'insertText', target: { value: 'will_error' } })
    await expect(
      screen.findByText('映画の取得に失敗しました。もう一度お試しください。'),
    ).resolves.toBeVisible()
  })

  it('shows async autocomplete empty results and errors without a misleading empty state', async () => {
    expect.hasAssertions()
    renderComponentDoc('autocomplete')
    const input = screen.getByRole('combobox', { name: 'Search movies' })

    fireEvent.input(input, { inputType: 'insertText', target: { value: 'no-such-movie' } })
    await expect(screen.findByText('No matching movies.')).resolves.toBeVisible()
    fireEvent.input(input, { inputType: 'insertText', target: { value: 'will_error' } })
    await expect(
      screen.findByText('Failed to fetch movies. Please try again.'),
    ).resolves.toBeVisible()
    expect(screen.queryByText('No matching movies.')).not.toBeInTheDocument()
    fireEvent.input(input, { inputType: 'deleteContentBackward', target: { value: '' } })
    await expect(screen.findByText('Start typing to search movies.')).resolves.toBeVisible()
    expect(screen.queryByRole('option')).not.toBeInTheDocument()
  })

  it('ignores stale async autocomplete results after the query changes or clears', async () => {
    expect.hasAssertions()
    renderComponentDoc('autocomplete')
    const input = screen.getByRole('combobox', { name: 'Search movies' })

    fireEvent.input(input, { inputType: 'insertText', target: { value: 'Matrix' } })
    fireEvent.input(input, { inputType: 'insertText', target: { value: 'Inception' } })
    await expect(screen.findByRole('option', { name: /Inception/ })).resolves.toHaveTextContent(
      '2010',
    )
    expect(screen.queryByRole('option', { name: /The Matrix/ })).not.toBeInTheDocument()
    fireEvent.input(input, { inputType: 'insertText', target: { value: 'Matrix' } })
    fireEvent.input(input, { inputType: 'deleteContentBackward', target: { value: '' } })
    await new Promise((resolve) => {
      setTimeout(resolve, 450)
    })
    expect(screen.queryByRole('option')).not.toBeInTheDocument()
    expect(input).toHaveValue('')
  })

  it('renders avatar initials and an icon badge without requiring an image', () => {
    expect.hasAssertions()
    renderComponentDoc('avatar')
    const fallback = screen.getByText('JK', { exact: true }),
      avatar = fallback.closest('[data-slot="avatar"]')
    expect(fallback).toBeVisible()
    expect(avatar?.querySelector('[data-slot="avatar-image"]')).toBeNull()
    expect(avatar?.querySelector('[data-slot="avatar-badge"] svg')).toBeInTheDocument()
  })

  it('renders compiled MDX with docs components and heading ids matching the TOC', () => {
    expect.hasAssertions()
    const page = allStylingPages.find((item) => item.slug === 'colors')
    if (!page) {
      throw new Error('The colors page is required for this test.')
    }
    render(
      <ContentPage page={page} pages={[page]} link={docsPageLink('/docs/styling/$slug')}>
        <DocsPageContent code={page.mdx} />
        <DocsPageTableOfContents aria-label="Contents" />
      </ContentPage>,
    )

    for (const heading of page.headings.filter((item) => item.level === 2)) {
      expect(screen.getByRole('heading', { level: 2, name: heading.text })).toHaveAttribute(
        'id',
        heading.id,
      )
    }
    expect(screen.getByText(/bg-surface-background text-on-surface/)).toBeInTheDocument()
    expect(screen.getAllByRole('button', { name: /copy/i }).length).toBeGreaterThan(0)
    expect(screen.getByRole('navigation', { name: 'Contents' })).toHaveClass('fixed')
  })

  it('renders Markdown tables in an accessible Ixia container and preserves alignment', () => {
    expect.hasAssertions()
    const page = allStylingPages.find((item) => item.slug === 'colors')
    if (!page) {
      throw new Error('The colors page is required for this test.')
    }
    render(<DocsPageContent code={page.mdx} />)

    const header = screen.getByRole('columnheader', { name: 'Lightness' }),
      table = header.closest('table')
    if (!table) {
      throw new Error('The lightness header must belong to a table.')
    }

    expect(table.closest('[data-slot="table-container"]')).toHaveAttribute(
      'data-variant',
      'outline',
    )
    expect(header).toHaveStyle({ textAlign: 'right' })
    expect(within(table).getByRole('cell', { name: '97.5%' })).toHaveStyle({ textAlign: 'right' })
  })

  it('links neighbors through the typed docs route', () => {
    expect.hasAssertions()
    const [first, second] = allStylingPages.toSorted(
      (left, right) => (left.order ?? 0) - (right.order ?? 0),
    )
    if (!first || !second) {
      throw new Error('Two styling pages are required for this test.')
    }
    render(
      <ContentPage page={first} pages={allStylingPages} link={docsPageLink('/docs/styling/$slug')}>
        <ContentPage.Pagination>
          <ContentPage.Pagination.Next />
        </ContentPage.Pagination>
      </ContentPage>,
    )
    expect(screen.getByRole('link', { name: 'Next page' })).toHaveAttribute(
      'href',
      `/docs/styling/${second.slug}`,
    )
  })
})
