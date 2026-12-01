// oxlint-disable id-length
import { Link } from '@tanstack/react-router'
import { Accordion } from 'ixia-ui-react/accordion'
import { Alert } from 'ixia-ui-react/alert'
import { AlertDialog } from 'ixia-ui-react/alert-dialog'
import { Autocomplete } from 'ixia-ui-react/autocomplete'
import { Avatar, AvatarFallback } from 'ixia-ui-react/avatar'
import { Badge } from 'ixia-ui-react/badge'
import { BentoBox } from 'ixia-ui-react/bento-box'
import { Breadcrumb } from 'ixia-ui-react/breadcrumb'
import { Button } from 'ixia-ui-react/button'
import { ButtonGroup, ButtonGroupDivider, ButtonGroupText } from 'ixia-ui-react/button-group'
import { Calendar } from 'ixia-ui-react/calendar'
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartTooltipIndicator,
  ChartTooltipLabel,
  ChartTooltipName,
  ChartTooltipPayload,
  ChartTooltipValue,
} from 'ixia-ui-react/chart'
import { CodeBlock } from 'ixia-ui-react/code-block'
import { ColorPicker } from 'ixia-ui-react/color-picker'
import { Combobox } from 'ixia-ui-react/combobox'
import { ContextMenu } from 'ixia-ui-react/context-menu'
import { CopyButton } from 'ixia-ui-react/copy-button'
import { Dialog } from 'ixia-ui-react/dialog'
import { Drawer } from 'ixia-ui-react/drawer'
import { Dropzone } from 'ixia-ui-react/dropzone'
import { Field } from 'ixia-ui-react/field'
import { Form } from 'ixia-ui-react/form'
import { Icon, IconProvider } from 'ixia-ui-react/icon'
import { IconContainer } from 'ixia-ui-react/icon-container'
import { Input } from 'ixia-ui-react/input'
import { InputGroup } from 'ixia-ui-react/input-group'
import { InputOTP } from 'ixia-ui-react/input-otp'
import { Kbd } from 'ixia-ui-react/kbd'
import { Label } from 'ixia-ui-react/label'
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
import { RadioGroup } from 'ixia-ui-react/radio-group'
import { ResizeableHandle, ResizeablePanel, ResizeablePanelGroup } from 'ixia-ui-react/resizeable'
import { ScrollArea } from 'ixia-ui-react/scroll-area'
import { Select } from 'ixia-ui-react/select'
import { Separator } from 'ixia-ui-react/separator'
import { Sidebar } from 'ixia-ui-react/sidebar'
import { SiteHeader } from 'ixia-ui-react/site-header'
import { Skeleton } from 'ixia-ui-react/skeleton'
import { Slider } from 'ixia-ui-react/slider'
import { SliderGroup } from 'ixia-ui-react/slider-group'
import { Switch } from 'ixia-ui-react/switch'
import { TableOfContents } from 'ixia-ui-react/table-of-contents'
import { Tabs } from 'ixia-ui-react/tabs'
import { TextArea } from 'ixia-ui-react/text-area'
import { Toggle } from 'ixia-ui-react/toggle'
import { ToggleGroup } from 'ixia-ui-react/toggle-group'
import { Tooltip } from 'ixia-ui-react/tooltip'
import { Area, AreaChart, Bar, BarChart, CartesianGrid, XAxis } from 'recharts'

import { ContentCodeBlock, ContentCodeExample, ContentPreview } from '@/features/content-page'
import { AsyncMovieAutocomplete } from '@/features/docs/components/async-movie-autocomplete'
import { ColorSwatches, PrimitivePalette } from '@/features/docs/components/colors'
import { IconGallery, IconWeights } from '@/features/docs/components/icons'
import { LayerTreePreview } from '@/features/docs/components/layer-tree-preview'
import { ProductsTable } from '@/features/docs/components/products-table'
import type { MdxComponents } from '@/features/markdown-full'

import { docsTableComponents } from './table'

function DocsMdxLink({ children, href, ...props }: React.ComponentProps<'a'>) {
  const className = 'font-semibold hover:underline',
    style = { color: 'var(--color-brand-primary)' }

  if (href?.startsWith('/') && !href.startsWith('//')) {
    return (
      <Link to={href} className={className} style={style} {...props}>
        {children}
      </Link>
    )
  }
  return (
    <a href={href} className={className} style={style} {...props}>
      {children}
    </a>
  )
}

const docsMdxComponents: MdxComponents = {
  Accordion,
  Alert,
  AlertDialog,
  Area,
  AreaChart,
  AsyncMovieAutocomplete,
  Autocomplete,
  Avatar,
  AvatarFallback,
  Badge,
  Bar,
  BarChart,
  BentoBox,
  Breadcrumb,
  Button,
  ButtonGroup,
  ButtonGroupDivider,
  ButtonGroupText,
  Calendar,
  CartesianGrid,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartTooltipIndicator,
  ChartTooltipLabel,
  ChartTooltipName,
  ChartTooltipPayload,
  ChartTooltipValue,
  CodeBlock,
  CodeExample: ContentCodeExample,
  ColorPicker,
  ColorSwatches,
  Combobox,
  ContextMenu,
  CopyButton,
  Dialog,
  Drawer,
  Dropzone,
  Field,
  Form,
  Icon,
  IconContainer,
  IconGallery,
  IconProvider,
  IconWeights,
  Input,
  InputGroup,
  InputOTP,
  Kbd,
  Label,
  LayerTreePreview,
  Map,
  Menu,
  Meter,
  NavBar,
  NavigationMenu,
  NumberField,
  Popover,
  Preview: ContentPreview,
  PreviewCard,
  PrimitivePalette,
  ProductsTable,
  Profile,
  Progress,
  RadarPing,
  RadioGroup,
  ResizeableHandle,
  ResizeablePanel,
  ResizeablePanelGroup,
  ScrollArea,
  Select,
  Separator,
  Sidebar,
  SiteHeader,
  Skeleton,
  Slider,
  SliderGroup,
  Switch,
  TableOfContents,
  Tabs,
  TextArea,
  Toggle,
  ToggleGroup,
  Tooltip,
  XAxis,
  ...docsTableComponents,
  a: DocsMdxLink,
  pre: ContentCodeBlock,
}

export { docsMdxComponents }
