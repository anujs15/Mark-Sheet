import {useReactTable, getCoreRowModel, flexRender, getSortedRowModel} from '@tanstack/react-table'
// Import necessary TanStack Table functions for table creation and sorting
import { useState } from 'react'

/**
 * TableData component for displaying student data in a sortable table
 * @param {Array} data - Array of student objects to display
 * @param {function} onDelete - Function to handle student deletion
 * @param {function} onEdit - Function to handle student editing
 */
const TableData = ({ data, onDelete, onEdit }) => {
  // State to track column sorting
  const [sorting, setSorting] = useState([])

  // Define table columns and their properties
  const columns = [
    {
      header: 'Name', // Column header text
      accessorKey: 'studentName', // Property to access from data objects
    },
    {
      header: 'Age',
      accessorKey: 'age',
    },
    {
      header: 'm1', // Subject 1 marks
      accessorKey: 'Mark1',
    },
    {
      header: 'm2', // Subject 2 marks
      accessorKey: 'Mark2',
    },
    {
      header: 'm3', // Subject 3 marks
      accessorKey: 'Mark3',
    },
    {
      header: 'm4', // Subject 4 marks
      accessorKey: 'Mark4',
    },
    {
      header: 'm5', // Subject 5 marks
      accessorKey: 'Mark5',
    },
    {
      header: 'Percentage',
      // Calculate percentage dynamically from marks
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
      // Determine division dynamically based on percentage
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
      // Render an edit button for each row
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
      // Render a delete button for each row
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

  // Initialize TanStack table with configuration
  const table = useReactTable({
    data, // The data to display
    columns, // Column definitions
    state: {
      sorting, // Current sorting state
    },
    onSortingChange: setSorting, // Handler for sort changes
    getCoreRowModel: getCoreRowModel(), // Core table functionality
    getSortedRowModel: getSortedRowModel(), // Enables sorting
  })

  return (
    <div className="overflow-x-auto">
      {/* Render the table */}
      <table className="min-w-full text-sm text-left">
        {/* Table header */}
        <thead className="text-white">
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th
                  key={header.id}
                  className="px-4 py-2 font-medium cursor-pointer"
                  onClick={header.column.getToggleSortingHandler()} // Enable sorting on click
                >
                  {/* Render header content */}
                  {flexRender(
                    header.column.columnDef.header,
                    header.getContext()
                  )}
                  {/* Show sort direction indicators */}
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
        {/* Table body */}
        <tbody className="text-white">
          {table.getRowModel().rows.length > 0 ? (
            // Map over rows if data exists
            table.getRowModel().rows.map((row) => (
              <tr key={row.id} className="border-b border-gray-700">
                {row.getVisibleCells().map((cell) => (
                  <td
                    key={cell.id}
                    className="px-4 py-2"
                  >
                    {/* Render cell content */}
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            // Display message if no data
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

