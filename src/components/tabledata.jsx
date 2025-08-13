import {useReactTable, getCoreRowModel, flexRender, getSortedRowModel} from '@tanstack/react-table'
import { useState } from 'react'

const TableData = ({ data, onDelete, onEdit }) => {
  const [sorting, setSorting] = useState([])

  const columns = [
    {
      header: 'Name',
      accessorKey: 'studentName',
    },
    {
      header: 'Age',
      accessorKey: 'age',
    },
    {
      header: 'm1',
      accessorKey: 'Mark1',
    },
    {
      header: 'm2',
      accessorKey: 'Mark2',
    },
    {
      header: 'm3',
      accessorKey: 'Mark3',
    },
    {
      header: 'm4',
      accessorKey: 'Mark4',
    },
    {
      header: 'm5',
      accessorKey: 'Mark5',
    },
    {
      header: 'Percentage',
      accessorFn: (row) => {
        const total =
          parseInt(row.Mark1) +
          parseInt(row.Mark2) +
          parseInt(row.Mark3) +
          parseInt(row.Mark4) +
          parseInt(row.Mark5)
        return ((total / 500) * 100).toFixed(1) + '%'
      },
    },
    {
      header: 'Division',
      accessorFn: (row) => {
        const total =
          parseInt(row.Mark1) +
          parseInt(row.Mark2) +
          parseInt(row.Mark3) +
          parseInt(row.Mark4) +
          parseInt(row.Mark5)
        const percentage = (total / 500) * 100
        
        if (percentage >= 60) return 'First Division'
        if (percentage >= 45) return 'Second Division'
        if (percentage >= 33) return 'Third Division'
        return 'Fail'
      },
    },
    {
      header: 'Edit',
      cell: ({ row }) => (
        <button 
          onClick={() => onEdit(row.index)} 
          className="bg-blue-500 hover:bg-blue-700 text-white py-1 px-2 rounded text-xs"
        >
          Edit
        </button>
      ),
    },
    {
      header: 'Delete',
      cell: ({ row }) => (
        <button 
          onClick={() => onDelete(row.index)} 
          className="bg-red-500 hover:bg-red-700 text-white py-1 px-2 rounded text-xs"
        >
          Delete
        </button>
      ),
    },
  ]

  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
    },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  })

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-sm text-left">
        <thead className="text-white">
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th
                  key={header.id}
                  className="px-4 py-2 font-medium cursor-pointer"
                  onClick={header.column.getToggleSortingHandler()}
                >
                  {flexRender(
                    header.column.columnDef.header,
                    header.getContext()
                  )}
                  {
                    { asc: ' ', desc: ' ' }[
                      header.column.getIsSorted() ?? null
                    ]
                  }
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody className="text-white">
          {table.getRowModel().rows.length > 0 ? (
            table.getRowModel().rows.map((row) => (
              <tr key={row.id} className="border-b border-gray-700">
                {row.getVisibleCells().map((cell) => (
                  <td
                    key={cell.id}
                    className="px-4 py-2"
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={columns.length} className="px-4 py-2 text-center">
                No records found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}

export default TableData

