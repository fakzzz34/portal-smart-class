import React from 'react';

interface Column<T> {
  header: string;
  accessor: keyof T | ((data: T) => React.ReactNode);
  className?: string;
}

interface TableProps<T> {
  data: T[];
  columns: Column<T>[];
  onRowClick?: (item: T) => void;
  className?: string;
  isSelectable?: boolean;
  selectedRows?: T[];
  onSelectRow?: (item: T) => void;
  onSelectAll?: () => void;
  isAllSelected?: boolean;
}

function Table<T extends { id?: string | number }>({ 
  data, 
  columns, 
  onRowClick, 
  className = '',
  isSelectable = false,
  selectedRows = [],
  onSelectRow,
  onSelectAll,
  isAllSelected = false
}: TableProps<T>) {
  const isRowSelected = (item: T) => {
    if (!item.id || !selectedRows.length) return false;
    return selectedRows.some(row => row.id === item.id);
  };

  return (
    <div className={`overflow-x-auto ${className}`}>
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            {isSelectable && (
              <th scope="col" className="px-6 py-3 w-10">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    checked={isAllSelected}
                    onChange={onSelectAll}
                  />
                </div>
              </th>
            )}
            {columns.map((column, index) => (
              <th
                key={index}
                scope="col"
                className={`px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider ${column.className || ''}`}
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {data.map((item, rowIndex) => (
            <tr 
              key={rowIndex} 
              className={`${onRowClick ? 'cursor-pointer hover:bg-gray-50' : ''} ${isRowSelected(item) ? 'bg-blue-50' : ''}`}
              onClick={() => onRowClick && onRowClick(item)}
            >
              {isSelectable && (
                <td className="px-6 py-4 whitespace-nowrap w-10" onClick={(e) => e.stopPropagation()}>
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                      checked={isRowSelected(item)}
                      onChange={() => onSelectRow && onSelectRow(item)}
                    />
                  </div>
                </td>
              )}
              {columns.map((column, colIndex) => {
                const cellContent = typeof column.accessor === 'function' 
                  ? column.accessor(item)
                  : item[column.accessor];
                  
                return (
                  <td key={colIndex} className="px-6 py-4 whitespace-nowrap">
                    {cellContent}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Table;