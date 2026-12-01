import { createLayerTreeColumnHelper, LayerTree, useLayerTreeTable } from 'ixia-ui-react/layer-tree'

interface LayerNode {
  id: string
  name: string
  children?: LayerNode[]
}

const data: LayerNode[] = [
    { children: [{ id: 'image', name: 'Image' }], id: 'folder', name: 'Background' },
  ],
  column = createLayerTreeColumnHelper<LayerNode>(),
  columns = column.columns([
    column.accessor('name', {
      cell: ({ cell }) => <cell.LayerTreeTriggerCell />,
      header: 'Layer',
    }),
  ])

function LayerTreePreview() {
  const table = useLayerTreeTable({
    columns,
    data,
    getRowCanExpand: (row) => Boolean(row.original.children?.length),
    getRowId: (row) => row.id,
    getSubRows: (row) => row.children ?? [],
    key: 'layers-example',
  })

  return (
    <table.AppTable>
      <LayerTree className="h-[12rem] w-[16rem]">
        <table.LayerTreeBody />
      </LayerTree>
    </table.AppTable>
  )
}

export { LayerTreePreview }
