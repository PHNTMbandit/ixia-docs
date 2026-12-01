import { useAppTable } from 'ixia-ui-react/table'

const columns = [
    { accessorKey: 'name', header: 'Product' },
    { accessorKey: 'category', header: 'Category' },
  ],
  data = [
    { category: 'Stationery', name: 'Notebook' },
    { category: 'Office', name: 'Desk lamp' },
  ]

function ProductsTable() {
  const table = useAppTable({ columns, data, key: 'products' })

  return (
    <table.AppTable>
      <table.Container>
        <table.Viewport>
          <table.Header />
          <table.Body />
        </table.Viewport>
      </table.Container>
    </table.AppTable>
  )
}

export { ProductsTable }
