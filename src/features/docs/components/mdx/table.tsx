import { TableContainer } from 'ixia-ui-react/table'
import { cn } from 'ixia-ui-react/utils'

import type { MdxComponents } from '@/features/markdown-full'

const docsTableComponents = {
  table: ({ className, ...props }: React.ComponentProps<'table'>) => (
    <TableContainer className="my-md overflow-x-auto bg-surface">
      <table
        className={cn(
          'w-full border-collapse text-sm [&_code]:rounded-sm [&_code]:px-2xs [&_code]:py-3xs',
          className,
        )}
        {...props}
      />
    </TableContainer>
  ),
  tbody: ({ className, ...props }: React.ComponentProps<'tbody'>) => (
    <tbody className={cn('divide-y divide-border', className)} {...props} />
  ),
  td: ({ className, ...props }: React.ComponentProps<'td'>) => (
    <td className={cn('bg-surface-background px-md py-sm align-top', className)} {...props} />
  ),
  th: ({ className, ...props }: React.ComponentProps<'th'>) => (
    <th
      className={cn('px-md py-sm text-left font-semibold whitespace-nowrap', className)}
      {...props}
    />
  ),
  thead: ({ className, ...props }: React.ComponentProps<'thead'>) => (
    <thead className={cn('border-b border-border bg-surface', className)} {...props} />
  ),
  tr: (props: React.ComponentProps<'tr'>) => <tr {...props} />,
} satisfies MdxComponents

export { docsTableComponents }
