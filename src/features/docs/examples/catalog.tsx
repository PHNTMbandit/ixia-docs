import { CircleIcon, FolderIcon, SquareIcon } from '@phosphor-icons/react'
import type { ExpandedState } from '@tanstack/react-table'
import { Accordion } from 'ixia-ui-react/accordion'
import { Alert } from 'ixia-ui-react/alert'
import { AlertDialog } from 'ixia-ui-react/alert-dialog'
import { Autocomplete, AutocompleteInputGroupInput } from 'ixia-ui-react/autocomplete'
import { Avatar } from 'ixia-ui-react/avatar'
import { Badge } from 'ixia-ui-react/badge'
import { BentoBox } from 'ixia-ui-react/bento-box'
import { Breadcrumb } from 'ixia-ui-react/breadcrumb'
import { Button } from 'ixia-ui-react/button'
import { ButtonGroup } from 'ixia-ui-react/button-group'
import { ChartContainer } from 'ixia-ui-react/chart'
import { Checkbox } from 'ixia-ui-react/checkbox'
import { CheckboxGroup } from 'ixia-ui-react/checkbox-group'
import { CodeBlock } from 'ixia-ui-react/code-block'
import { Collapsible } from 'ixia-ui-react/collapsible'
import { ColorChannelSlider } from 'ixia-ui-react/color-channel-slider'
import { ColorPicker } from 'ixia-ui-react/color-picker'
import { Combobox } from 'ixia-ui-react/combobox'
import { ContextMenu } from 'ixia-ui-react/context-menu'
import { CopyButton } from 'ixia-ui-react/copy-button'
import { Dialog } from 'ixia-ui-react/dialog'
import { Drawer } from 'ixia-ui-react/drawer'
import { Dropzone } from 'ixia-ui-react/dropzone'
import { Field } from 'ixia-ui-react/field'
import { Form, useAppForm } from 'ixia-ui-react/form'
import { Icon } from 'ixia-ui-react/icon'
import { IconContainer } from 'ixia-ui-react/icon-container'
import { Input } from 'ixia-ui-react/input'
import { InputGroup } from 'ixia-ui-react/input-group'
import { InputOTP } from 'ixia-ui-react/input-otp'
import { Kbd } from 'ixia-ui-react/kbd'
import { Label } from 'ixia-ui-react/label'
import { createLayerTreeColumnHelper, useLayerTreeTable } from 'ixia-ui-react/layer-tree'
import { Map } from 'ixia-ui-react/map'
import { Menu } from 'ixia-ui-react/menu'
import { Meter } from 'ixia-ui-react/meter'
import { NavBar } from 'ixia-ui-react/nav-bar'
import { NavigationMenu } from 'ixia-ui-react/navigation-menu'
import { NumberField } from 'ixia-ui-react/number-field'
import { Popover } from 'ixia-ui-react/popover'
import { PreviewCard } from 'ixia-ui-react/preview-card'
import { Profile } from 'ixia-ui-react/profile'
import { Progress } from 'ixia-ui-react/progress'
import { RadarPing } from 'ixia-ui-react/radar-ping'
import { RadioGroup, Radio } from 'ixia-ui-react/radio-group'
import { ResizeableHandle, ResizeablePanel, ResizeablePanelGroup } from 'ixia-ui-react/resizeable'
import { ScrollArea } from 'ixia-ui-react/scroll-area'
import { Select } from 'ixia-ui-react/select'
import { Separator } from 'ixia-ui-react/separator'
import { Sidebar, SidebarProvider } from 'ixia-ui-react/sidebar'
import { SiteHeader } from 'ixia-ui-react/site-header'
import { Skeleton } from 'ixia-ui-react/skeleton'
import { Slider } from 'ixia-ui-react/slider'
import { SliderGroup } from 'ixia-ui-react/slider-group'
import { Switch } from 'ixia-ui-react/switch'
import { createAppColumnHelper, useAppTable } from 'ixia-ui-react/table'
import { TableOfContents } from 'ixia-ui-react/table-of-contents'
import { Tabs } from 'ixia-ui-react/tabs'
import { TextArea } from 'ixia-ui-react/text-area'
import { Toast, stackToastManager } from 'ixia-ui-react/toast'
import { Toggle } from 'ixia-ui-react/toggle'
import { ToggleGroup } from 'ixia-ui-react/toggle-group'
import { Tooltip } from 'ixia-ui-react/tooltip'
import { useMemo, useState } from 'react'
import type { ElementType, ReactElement } from 'react'

interface Project {
  name: string
  owner: string
  status: 'active' | 'pending' | 'archived'
}

interface Layer {
  children?: Layer[]
  icon: ElementType
  id: string
  locked: boolean
  name: string
  visible: boolean
}

function LayerTreeExample() {
  const columns = useMemo(() => {
      const columnHelper = createLayerTreeColumnHelper<Layer>()

      return columnHelper.columns([
        columnHelper.accessor('icon', {
          cell: ({ cell }) => <cell.LayerTreeIconCell />,
          enableSorting: false,
        }),
        columnHelper.accessor('name', {
          cell: ({ cell, row }) => <cell.LayerTreeTriggerCell dndDisabled={row.original.locked} />,
          header: 'Layer Name',
        }),
        columnHelper.accessor('visible', {
          cell: ({ cell }) => <cell.LayerTreeVisibilityCell />,
          header: 'Visible',
        }),
        columnHelper.accessor('locked', {
          cell: ({ cell }) => <cell.LayerTreeLockedCell />,
          header: 'Locked',
        }),
      ])
    }, []),
    data = useMemo<Layer[]>(
      () => [
        {
          children: [
            { icon: SquareIcon, id: 'headline', locked: false, name: 'Headline', visible: true },
            { icon: CircleIcon, id: 'badge', locked: true, name: 'Badge', visible: true },
          ],
          icon: FolderIcon,
          id: 'hero',
          locked: false,
          name: 'Hero section',
          visible: true,
        },
        { icon: SquareIcon, id: 'footer', locked: false, name: 'Footer', visible: false },
      ],
      [],
    ),
    [expanded, setExpanded] = useState<ExpandedState>({ hero: true }),
    table = useLayerTreeTable({
      columns,
      data,
      getRowCanExpand: (row) => Boolean(row.original.children?.length),
      getRowId: (row) => row.id,
      getSubRows: (row) => row.children ?? [],
      key: 'docs-layer-tree',
      onExpandedChange: setExpanded,
      state: { expanded },
    })

  return (
    <table.AppTable>
      <table.LayerTree className="h-[18rem] w-full max-w-[22rem]">
        <table.LayerTreeBody />
        <table.LayerTreeFooter>
          <table.LayerTreeSearch placeholder="Search layers..." />
        </table.LayerTreeFooter>
      </table.LayerTree>
    </table.AppTable>
  )
}

function projectStatusTone(value: string) {
  if (value === 'active') {
    return 'success'
  }
  if (value === 'pending') {
    return 'warning'
  }
  return 'neutral'
}

function TableExample() {
  const columns = useMemo(() => {
      const projectHelper = createAppColumnHelper<Project>()

      return projectHelper.columns([
        projectHelper.accessor('name', { header: 'Project' }),
        projectHelper.accessor('owner', { header: 'Owner' }),
        projectHelper.accessor('status', {
          cell: ({ cell }) => <cell.BadgeCell tone={projectStatusTone} />,
          header: 'Status',
        }),
      ])
    }, []),
    data = useMemo<Project[]>(
      () => [
        { name: 'Website redesign', owner: 'Ava Chen', status: 'active' },
        { name: 'Mobile app', owner: 'Liam Ortiz', status: 'pending' },
        { name: 'Brand refresh', owner: 'Noor Haddad', status: 'archived' },
      ],
      [],
    ),
    table = useAppTable({ columns, data, key: 'docs-projects' })

  return (
    <table.AppTable>
      <table.Container className="w-full max-w-[28rem]">
        <table.Viewport>
          <table.Header />
          <table.Body />
        </table.Viewport>
      </table.Container>
    </table.AppTable>
  )
}

function FieldExample() {
  const form = useAppForm({
    defaultValues: {
      projectName: '',
    },
  })

  return (
    <Form className="grid w-full max-w-[18rem] gap-md">
      <form.AppForm>
        <form.AppField name="projectName">
          {(field) => (
            <Field className="grid gap-sm">
              <field.Label />
              <field.Input placeholder="Website redesign" />
            </Field>
          )}
        </form.AppField>
      </form.AppForm>
    </Form>
  )
}

function FormExample() {
  const form = useAppForm({
    defaultValues: {
      email: '',
    },
  })

  return (
    <Form className="w-full max-w-[18rem]">
      <form.AppForm>
        <form.AppField name="email">
          {(field) => (
            <Field>
              <field.Label />
              <field.Input placeholder="name@example.com" />
              <field.Errors />
            </Field>
          )}
        </form.AppField>
        <form.Submit>Save</form.Submit>
      </form.AppForm>
    </Form>
  )
}

const catalogExamples: Record<string, ReactElement> = {
  accordion: (
    <Accordion defaultValue={['overview']}>
      <Accordion.Item value="overview">
        <Accordion.Header>
          <Accordion.Title>Project overview</Accordion.Title>
        </Accordion.Header>
        <Accordion.Panel>Your team has shipped 12 updates this month.</Accordion.Panel>
      </Accordion.Item>
    </Accordion>
  ),
  alert: (
    <Alert tone="success">
      <Alert.Title>Deployment complete</Alert.Title>
      <Alert.Description>Version 2.4.0 is live in production.</Alert.Description>
    </Alert>
  ),
  'alert-dialog': (
    <AlertDialog>
      <AlertDialog.Trigger>Delete workspace</AlertDialog.Trigger>
      <AlertDialog.Popup>
        <AlertDialog.Header>
          <AlertDialog.Title>Delete this workspace?</AlertDialog.Title>
        </AlertDialog.Header>
        <AlertDialog.Footer>
          <AlertDialog.Close>Cancel</AlertDialog.Close>
          <AlertDialog.Confirm>Delete</AlertDialog.Confirm>
        </AlertDialog.Footer>
      </AlertDialog.Popup>
    </AlertDialog>
  ),
  autocomplete: (
    <Autocomplete>
      <Autocomplete.InputGroup>
        <AutocompleteInputGroupInput placeholder="Search countries…" />
      </Autocomplete.InputGroup>
      <Autocomplete.Content>
        <Autocomplete.List>
          <Autocomplete.Item value="Japan">Japan</Autocomplete.Item>
          <Autocomplete.Item value="Canada">Canada</Autocomplete.Item>
        </Autocomplete.List>
      </Autocomplete.Content>
    </Autocomplete>
  ),
  avatar: (
    <Avatar className="size-[3.5rem]">
      <Avatar.Fallback>AK</Avatar.Fallback>
      <Avatar.Badge />
    </Avatar>
  ),
  badge: <Badge tone="success">Published</Badge>,
  'bento-box': (
    <BentoBox className="w-full max-w-[18rem]">
      <BentoBox.Header>
        <BentoBox.Title>Weekly activity</BentoBox.Title>
        <BentoBox.Description>Workspace engagement</BentoBox.Description>
      </BentoBox.Header>
      <BentoBox.Content>
        <span className="text-3xl font-semibold">84%</span>
        <span className="ml-sm text-sm text-on-surface-muted">+12% this week</span>
      </BentoBox.Content>
    </BentoBox>
  ),
  breadcrumb: (
    <Breadcrumb>
      <Breadcrumb.Item>
        <Breadcrumb.Link>Workspace</Breadcrumb.Link>
      </Breadcrumb.Item>
      <Breadcrumb.Separator />
      <Breadcrumb.Item>
        <Breadcrumb.Link>Projects</Breadcrumb.Link>
      </Breadcrumb.Item>
      <Breadcrumb.Separator />
      <Breadcrumb.Item>Design system</Breadcrumb.Item>
    </Breadcrumb>
  ),
  button: <Button type="submit">Click me</Button>,
  'button-group': (
    <ButtonGroup>
      <Button variant="secondary" tone="neutral">
        Day
      </Button>
      <Button variant="secondary" tone="neutral">
        Week
      </Button>
      <Button variant="secondary" tone="neutral">
        Month
      </Button>
    </ButtonGroup>
  ),
  chart: (
    <ChartContainer
      className="h-[10rem] w-full max-w-[18rem]"
      config={{ revenue: { color: 'var(--color-brand)', label: 'Revenue' } }}
      initialDimension={{ height: 160, width: 288 }}
    >
      <svg className="size-full" viewBox="0 0 288 160">
        <path
          d="M12 132 64 108 112 116 160 62 208 75 276 24"
          stroke="currentColor"
          fill="none"
          strokeWidth="3"
        />
      </svg>
    </ChartContainer>
  ),
  checkbox: (
    <div className="flex items-center gap-md">
      <Checkbox checked />
      <span className="text-sm">Save this preference</span>
    </div>
  ),
  'checkbox-group': (
    <CheckboxGroup className="grid gap-md">
      <div className="flex items-center gap-sm">
        <Checkbox checked />
        <span>Email updates</span>
      </div>
    </CheckboxGroup>
  ),
  'code-block': (
    <CodeBlock
      className="w-full max-w-[20rem]"
      items={[{ code: 'const greeting = "Hello, world!"', id: 'example', name: 'example.ts' }]}
    >
      <CodeBlock.Header>
        <CodeBlock.Name />
      </CodeBlock.Header>
      <CodeBlock.Window />
    </CodeBlock>
  ),
  collapsible: (
    <Collapsible defaultOpen className="w-full max-w-[18rem]">
      <Collapsible.Trigger>Release notes</Collapsible.Trigger>
      <Collapsible.Panel>
        <p className="pt-md text-sm">New dashboard filters and faster search.</p>
      </Collapsible.Panel>
    </Collapsible>
  ),
  'color-channel-slider': <ColorChannelSlider trackStyle={['#4f46e5', '#d1d5db']} />,
  'color-picker': <ColorPicker />,
  combobox: (
    <Combobox defaultValue="Design">
      <Combobox.Input placeholder="Choose a team…" />
      <Combobox.Popup>
        <Combobox.List>
          <Combobox.Item value="Design">Design</Combobox.Item>
          <Combobox.Item value="Engineering">Engineering</Combobox.Item>
        </Combobox.List>
      </Combobox.Popup>
    </Combobox>
  ),
  'context-menu': (
    <ContextMenu>
      <ContextMenu.Trigger className="rounded-md border px-xl py-lg text-sm">
        Right-click
      </ContextMenu.Trigger>
      <ContextMenu.Popup>
        <ContextMenu.Item>Duplicate</ContextMenu.Item>
        <ContextMenu.Separator />
        <ContextMenu.Item>Delete</ContextMenu.Item>
      </ContextMenu.Popup>
    </ContextMenu>
  ),
  'copy-button': <CopyButton content="https://ixia-ui.dev">{() => 'Copy link'}</CopyButton>,
  dialog: (
    <Dialog>
      <Dialog.Trigger>Invite your team</Dialog.Trigger>
      <Dialog.Popup>
        <Dialog.Header>
          <Dialog.Title>Invite your team</Dialog.Title>
        </Dialog.Header>
        <Input placeholder="name@example.com" />
        <Dialog.Footer>
          <Dialog.Close>Cancel</Dialog.Close>
          <button
            type="button"
            className="rounded-md bg-brand-default px-md py-sm text-sm text-white"
          >
            Send
          </button>
        </Dialog.Footer>
      </Dialog.Popup>
    </Dialog>
  ),
  drawer: (
    <Drawer>
      <Drawer.Trigger>Project details</Drawer.Trigger>
      <Drawer.Popup>
        <Drawer.Header>
          <Drawer.Title>Project details</Drawer.Title>
        </Drawer.Header>
        <div className="py-lg text-sm">
          Visibility <strong className="ml-sm">Team</strong>
        </div>
      </Drawer.Popup>
    </Drawer>
  ),
  dropzone: (
    <Dropzone className="w-full max-w-[20rem]">
      <Dropzone.Container>
        <Dropzone.Heading>Drop files to upload</Dropzone.Heading>
        <Dropzone.Subtitle>or browse from your computer</Dropzone.Subtitle>
        <Dropzone.Formats>PNG, JPG or PDF · up to 10 MB</Dropzone.Formats>
      </Dropzone.Container>
    </Dropzone>
  ),
  field: <FieldExample />,
  form: <FormExample />,
  icon: <Icon name="success" weight="bold" />,
  'icon-container': (
    <IconContainer tone="brand" size="large">
      <span aria-hidden="true" className="text-xl">
        ✦
      </span>
    </IconContainer>
  ),
  input: <Input className="w-full max-w-[18rem]" placeholder="Search projects…" />,
  'input-group': (
    <InputGroup className="w-full max-w-[18rem]">
      <InputGroup.Addon>https://</InputGroup.Addon>
      <InputGroup.Input value="ixia-ui.dev" readOnly />
      <InputGroup.Separator />
      <InputGroup.Addon>.com</InputGroup.Addon>
    </InputGroup>
  ),
  'input-otp': (
    <InputOTP id="verification-code" defaultValue="248" length={4}>
      <InputOTP.Slot />
      <InputOTP.Slot />
      <InputOTP.Slot />
      <InputOTP.Slot />
    </InputOTP>
  ),
  kbd: <Kbd>⌘ K</Kbd>,
  label: <Label>Email address</Label>,
  'layer-tree': <LayerTreeExample />,
  map: (
    <div className="h-[11rem] w-full max-w-[18rem] overflow-hidden rounded-lg border">
      <Map layers={[]}>
        <Map.ControlGroup position="top-right">
          <span className="rounded-md bg-surface px-sm py-xs text-xs">Map layers</span>
        </Map.ControlGroup>
      </Map>
    </div>
  ),
  menu: (
    <Menu>
      <Menu.Trigger>Project actions</Menu.Trigger>
      <Menu.Popup>
        <Menu.Item>Open project</Menu.Item>
        <Menu.Item>Share…</Menu.Item>
        <Menu.Separator />
        <Menu.Item>Archive</Menu.Item>
      </Menu.Popup>
    </Menu>
  ),
  meter: (
    <Meter value={68} className="w-full max-w-[18rem]">
      <Meter.Header>
        <Meter.Label>Storage used</Meter.Label>
        <Meter.Value />
      </Meter.Header>
      <Meter.Track>
        <Meter.Indicator />
      </Meter.Track>
      <Meter.Footer>
        <Meter.Subtitle>6.8 GB of 10 GB</Meter.Subtitle>
      </Meter.Footer>
    </Meter>
  ),
  'nav-bar': (
    <NavBar>
      <NavBar.Item isActive>Overview</NavBar.Item>
      <NavBar.Item>Members</NavBar.Item>
      <NavBar.Item>Settings</NavBar.Item>
    </NavBar>
  ),
  'navigation-menu': (
    <NavigationMenu>
      <NavigationMenu.List>
        <NavigationMenu.Item>
          <NavigationMenu.Trigger>Products</NavigationMenu.Trigger>
          <NavigationMenu.Popup>
            <NavigationMenu.Content>
              <NavigationMenu.ContentLink>Components</NavigationMenu.ContentLink>
            </NavigationMenu.Content>
          </NavigationMenu.Popup>
        </NavigationMenu.Item>
      </NavigationMenu.List>
    </NavigationMenu>
  ),
  'number-field': <NumberField label="Team size" defaultValue={24} min={0} max={100} />,
  popover: (
    <Popover>
      <Popover.Trigger>Filter by</Popover.Trigger>
      <Popover.Content>
        <Popover.Header>
          <Popover.Title>Quick filters</Popover.Title>
        </Popover.Header>
        <div className="pt-md text-sm">Status: In progress</div>
      </Popover.Content>
    </Popover>
  ),
  'preview-card': (
    <PreviewCard>
      <PreviewCard.Trigger render={<span />}>Design system</PreviewCard.Trigger>
      <PreviewCard.Popup>
        <strong>Design system</strong>
        <span className="text-sm text-on-surface-muted">Updated 2 hours ago</span>
      </PreviewCard.Popup>
    </PreviewCard>
  ),
  profile: (
    <Profile className="w-full max-w-[16rem]">
      <Avatar>
        <Avatar.Fallback>AK</Avatar.Fallback>
      </Avatar>
      <Profile.Content>
        <Profile.Name>Alex Kim</Profile.Name>
        <Profile.Subname>Product designer</Profile.Subname>
      </Profile.Content>
    </Profile>
  ),
  progress: (
    <Progress currentIndex={2} className="w-full max-w-[18rem]">
      <Progress.Label>
        <Progress.Title>Step 2 of 4</Progress.Title>
        <Progress.Description>Configure your workspace</Progress.Description>
      </Progress.Label>
      <Progress.Bar>
        <Progress.Indicator />
      </Progress.Bar>
    </Progress>
  ),
  'radar-ping': (
    <RadarPing tone="success" size="large">
      Live
    </RadarPing>
  ),
  'radio-group': (
    <RadioGroup defaultValue="monthly" className="grid gap-md">
      <div className="flex items-center gap-sm">
        <Radio value="monthly" />
        Monthly plan
      </div>
    </RadioGroup>
  ),
  resizeable: (
    <ResizeablePanelGroup className="flex h-[8rem] w-full max-w-[18rem] overflow-hidden rounded-lg border">
      <ResizeablePanel defaultSize={40} className="p-md text-sm">
        Navigation
      </ResizeablePanel>
      <ResizeableHandle withHandle />
      <ResizeablePanel defaultSize={60} className="p-md text-sm">
        Editor canvas
      </ResizeablePanel>
    </ResizeablePanelGroup>
  ),
  'scroll-area': (
    <ScrollArea className="h-[9rem] w-full max-w-[16rem] rounded-md border p-md">
      <div className="grid gap-md">
        <p>Alex updated the project description.</p>
        <p>Sam invited two new teammates.</p>
      </div>
    </ScrollArea>
  ),
  select: (
    <Select defaultValue="design">
      <Select.Trigger>
        <Select.Value />
      </Select.Trigger>
      <Select.Popup>
        <Select.List>
          <Select.Item value="design">Design</Select.Item>
          <Select.Item value="engineering">Engineering</Select.Item>
        </Select.List>
      </Select.Popup>
    </Select>
  ),
  separator: (
    <div className="grid w-full max-w-[16rem] gap-md text-sm">
      <span>Account settings</span>
      <Separator />
      <span>Notifications</span>
    </div>
  ),
  sidebar: (
    <SidebarProvider id="catalog-sidebar">
      <Sidebar className="h-[12rem]">
        <Sidebar.Header>{() => 'Workspace'}</Sidebar.Header>
        <Sidebar.Content>
          <Sidebar.Group>
            <Sidebar.GroupLabel>Projects</Sidebar.GroupLabel>
            <Sidebar.Menu>
              <Sidebar.MenuItem>Website redesign</Sidebar.MenuItem>
            </Sidebar.Menu>
          </Sidebar.Group>
        </Sidebar.Content>
      </Sidebar>
    </SidebarProvider>
  ),
  'site-header': (
    <SiteHeader className="w-full max-w-[20rem]">
      <SiteHeader.Group>
        <SiteHeader.Title>Acme Studio</SiteHeader.Title>
      </SiteHeader.Group>
    </SiteHeader>
  ),
  skeleton: (
    <div className="grid w-full max-w-[18rem] gap-md">
      <div className="flex items-center gap-md">
        <Skeleton className="size-[2.5rem] rounded-full" />
        <Skeleton className="h-sm w-[10rem]" />
      </div>
    </div>
  ),
  slider: <Slider defaultValue={42} min={0} max={100} className="w-full max-w-[16rem]" />,
  'slider-group': (
    <SliderGroup defaultValue={[64]}>
      <SliderGroup.Label>Volume</SliderGroup.Label>
      <SliderGroup.Slider min={0} max={100} step={1} defaultValue={64} />
      <SliderGroup.Value />
    </SliderGroup>
  ),
  switch: (
    <div className="flex items-center gap-md">
      <Switch checked />
      <span className="text-sm">Enable notifications</span>
    </div>
  ),
  table: <TableExample />,
  'table-of-contents': (
    <div className="w-full max-w-[16rem]">
      <TableOfContents>
        <TableOfContents.Title>On this page</TableOfContents.Title>
        <TableOfContents.List>
          <TableOfContents.Item targetId="toc-example-overview">Overview</TableOfContents.Item>
          <TableOfContents.Item targetId="toc-example-usage">Usage</TableOfContents.Item>
        </TableOfContents.List>
      </TableOfContents>
      <span id="toc-example-overview" className="sr-only" />
      <span id="toc-example-usage" className="sr-only" />
    </div>
  ),
  tabs: (
    <Tabs defaultValue="overview" className="w-full max-w-[18rem]">
      <Tabs.List>
        <Tabs.Tab value="overview">Overview</Tabs.Tab>
        <Tabs.Tab value="activity">Activity</Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value="overview">12 projects</Tabs.Panel>
      <Tabs.Panel value="activity">Latest updates</Tabs.Panel>
    </Tabs>
  ),
  'text-area': (
    <TextArea className="w-full max-w-[18rem]" placeholder="Add a short project description…" />
  ),
  toast: (
    <Toast>
      <button
        type="button"
        className="rounded-md border bg-surface px-md py-sm text-sm"
        onClick={() =>
          stackToastManager.add({
            description: 'Your project settings are up to date.',
            title: 'Changes saved',
            variant: 'success',
          })
        }
      >
        Show toast
      </button>
    </Toast>
  ),
  toggle: <Toggle pressed>Favorite</Toggle>,
  'toggle-group': (
    <ToggleGroup defaultValue={['left']} className="flex gap-xs">
      <Toggle value="left">Left</Toggle>
      <Toggle value="center">Center</Toggle>
    </ToggleGroup>
  ),
  tooltip: (
    <Tooltip>
      <Tooltip.Trigger>Hover for details</Tooltip.Trigger>
      <Tooltip.Content>Last updated just now</Tooltip.Content>
    </Tooltip>
  ),
}

export { catalogExamples }
