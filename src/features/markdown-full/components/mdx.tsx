// oxlint-disable id-length
import { MDXContent } from '@content-collections/mdx/react'

type MdxComponents = NonNullable<React.ComponentProps<typeof MDXContent>['components']>

interface MdxProps {
  code: string
  className?: string
  components?: MdxComponents
}

const defaultComponents = {
  a: ({ children, ...props }: React.ComponentProps<'a'>) => (
    <a
      className="font-semibold hover:underline"
      style={{ color: 'var(--color-brand-primary)' }}
      {...props}
    >
      {children}
    </a>
  ),
  blockquote: (props: React.ComponentProps<'blockquote'>) => (
    <blockquote
      className="my-md border-l-4 py-sm pl-lg italic opacity-75"
      style={{ borderColor: 'var(--color-brand-border-strong)' }}
      {...props}
    />
  ),
  code: (props: React.ComponentProps<'code'>) => (
    <code
      className="rounded-md bg-neutral-container px-2xs py-3xs font-body text-sm font-medium text-neutral-on-container"
      {...props}
    />
  ),
  h1: ({ children, ...props }: React.ComponentProps<'h1'>) => (
    <h1 className="mt-lg mb-md font-heading text-3xl font-bold" {...props}>
      {children}
    </h1>
  ),
  h2: ({ children, ...props }: React.ComponentProps<'h2'>) => (
    <h2 className="mt-xl mb-sm font-heading text-xl font-bold" {...props}>
      {children}
    </h2>
  ),
  h3: ({ children, ...props }: React.ComponentProps<'h3'>) => (
    <h3 className="mt-lg mb-xs font-heading text-lg font-bold" {...props}>
      {children}
    </h3>
  ),
  h4: ({ children, ...props }: React.ComponentProps<'h4'>) => (
    <h4 className="mt-md mb-xs font-heading text-base font-bold" {...props}>
      {children}
    </h4>
  ),
  h5: ({ children, ...props }: React.ComponentProps<'h5'>) => (
    <h5 className="mt-md mb-xs font-heading text-sm font-bold" {...props}>
      {children}
    </h5>
  ),
  h6: ({ children, ...props }: React.ComponentProps<'h6'>) => (
    <h6 className="mt-md mb-xs font-heading text-xs font-bold" {...props}>
      {children}
    </h6>
  ),
  img: ({ alt, ...props }: React.ComponentProps<'img'>) => (
    <img
      alt={alt ?? ''}
      className="my-md h-auto max-w-full"
      loading="lazy"
      style={{ borderRadius: '0.5rem' }}
      {...props}
    />
  ),
  li: (props: React.ComponentProps<'li'>) => <li className="leading-relaxed" {...props} />,
  ol: (props: React.ComponentProps<'ol'>) => (
    <ol className="my-sm list-inside list-decimal space-y-xs" {...props} />
  ),
  p: (props: React.ComponentProps<'p'>) => <p className="my-sm leading-relaxed" {...props} />,
  pre: (props: React.ComponentProps<'pre'>) => (
    <pre
      className="my-md overflow-x-auto p-lg text-sm"
      style={{
        backgroundColor: 'var(--color-surface-muted, rgba(0, 0, 0, 0.08))',
        borderRadius: '0.5rem',
      }}
      {...props}
    />
  ),
  table: (props: React.ComponentProps<'table'>) => (
    <div className="my-md overflow-x-auto">
      <table className="w-full border-collapse border" {...props} />
    </div>
  ),
  td: (props: React.ComponentProps<'td'>) => <td className="px-md py-sm" {...props} />,
  th: (props: React.ComponentProps<'th'>) => <th className="px-md py-sm text-left" {...props} />,
  thead: (props: React.ComponentProps<'thead'>) => (
    <thead className="bg-surface font-bold" {...props} />
  ),
  tr: (props: React.ComponentProps<'tr'>) => <tr className="border-b" {...props} />,
  ul: (props: React.ComponentProps<'ul'>) => (
    <ul className="my-sm list-inside list-disc space-y-xs" {...props} />
  ),
} satisfies MdxComponents

function Mdx({ code, className, components }: MdxProps) {
  return (
    <div className={className}>
      <MDXContent code={code} components={{ ...defaultComponents, ...components }} />
    </div>
  )
}

export { Mdx, type MdxComponents, type MdxProps }
