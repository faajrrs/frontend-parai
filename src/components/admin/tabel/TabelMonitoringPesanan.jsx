import React from "react";
import {
  useTable,
  useGlobalFilter,
  useAsyncDebounce,
  useFilters,
  useSortBy,
  usePagination,
} from "react-table";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronDoubleRightIcon,
  ChevronDoubleLeftIcon,
} from "@heroicons/react/solid";
import { ChevronDown, ChevronUp, ChevronsUpDown } from "lucide-react";

const StatusPill = ({ value }) => {
  const status = value.toLowerCase();
  let colorClass = "";

  switch (status) {
    case "pesanan baru":
      colorClass = "bg-[#EDF6FF] text-[#0F60FF]";
      break;
    case "sedang disiapkan":
      colorClass = "bg-[#F4FAEB] text-[#8BC34A]";
      break;
    case "dalam pengantaran":
      colorClass = "bg-[#EEFAFF] text-[#2196F3]";
      break;
    case "selesai":
      colorClass = "bg-[#F3FAF3] text-[#4CAF50]";
      break;
    case "dibatalkan":
      colorClass = "bg-[#FEF3F2] text-[#F44336]";
      break;
    default:
      colorClass = "bg-gray-100 text-gray-700";
  }

  // Gabungkan kelas dasar dengan kelas warna yang dipilih
  const className = `px-3 py-1 font-semibold text-xs rounded-[8px] shadow-sm ${colorClass}`;
  return <span className={className}>{value}</span>;
};

// Modifikasi TabelMonitoringPesanan
function TabelMonitoringPesanan({ columns, data, setActivePage }) {
  const {
    getTableProps,
    getTableBodyProps,
    headerGroups,
    prepareRow,
    page,
    canPreviousPage,
    canNextPage,
    pageOptions,
    pageCount,
    gotoPage,
    nextPage,
    previousPage,
    setPageSize,
    state: { pageIndex, pageSize },
  } = useTable(
    {
      columns,
      data,
      initialState: { pageIndex: 0, pageSize: 10 },
    },
    useFilters,
    useGlobalFilter,
    useSortBy,
    usePagination
  );

  return (
    <div className="bg-white rounded-t-lg">
      <div className="mt-2 flex flex-col">
        <div className="-my-8 overflow-x-auto sm:-mx-0 lg:-mx-0 hide-scrollbar">
          <div className="py-3 align-middle inline-block min-w-full sm:px-0 lg:px-0">
            <div className="overflow-hidden border-b border-[#DCDCDC] rounded-t-lg">
              <table
                {...getTableProps()}
                className="min-w-full divide-y divide-[#DCDCDC]"
              >
                <thead className="bg-[#EDEDED]">
                  {headerGroups.map((headerGroup) => (
                    <tr
                      {...headerGroup.getHeaderGroupProps()}
                      key={headerGroup.id}
                    >
                      {headerGroup.headers.map((column) => (
                        <th
                          scope="col"
                          className="px-6 py-3 text-left text-sm font-semibold text-[#292929]"
                          {...column.getHeaderProps(
                            column.getSortByToggleProps()
                          )}
                          key={column.id}
                        >
                          <div className="flex items-center justify-between">
                            {column.render("Header")}
                            <span className="ml-1">
                                {column.isSorted ? (
                                  column.isSortedDesc ? (
                                    <ChevronDown
                                      size={16}
                                      className="text-[#292929]"
                                    />
                                  ) : (
                                    <ChevronUp
                                      size={16}
                                      className="text-[#292929]"
                                    />
                                  )
                                ) : (
                                  <ChevronsUpDown
                                    size={16}
                                    className="text-[#292929] opacity-0 group-hover:opacity-100"
                                  />
                                )}
                              </span>
                          </div>
                        </th>
                      ))}
                    </tr>
                  ))}
                </thead>
                <tbody
                  {...getTableBodyProps()}
                  className="bg-white divide-y divide-[#DCDCDC]"
                >
                  {page.map((row) => {
                    prepareRow(row);
                    return (
                      <tr {...row.getRowProps()} key={row.id}>
                        {row.cells.map((cell) => {
                          const isStatusColumn =
                            cell.column.Header === "Status";
                          const isAksiColumn = cell.column.Header === "Aksi";
                          return (
                            <td
                              {...cell.getCellProps()}
                              key={cell.id}
                              className="px-4 py-3 whitespace-nowrap font-normal text-sm text-[#292929]"
                            >
                              {
                                isStatusColumn ? (
                                  <StatusPill value={cell.value} />
                                ) : (
                                  cell.render("Cell")
                                )
                              }
                            </td>
                          );
                        })}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
      {/* Pagination Controls */}
      <div className="flex items-center justify-between px-4 py-4 shadow-md rounded-b-lg">
        <div className="hidden sm:flex sm:flex-1 sm:items-center sm:justify-between pt-2">
          <div>
            <p className="text-sm text-[#292929]">
              Menampilkan{" "}
              <span className="font-medium">{pageIndex * pageSize + 1}</span>{" "}
              dari{" "}
              <span className="font-medium">
                {Math.min(data.length, (pageIndex + 1) * pageSize)}
              </span>{" "}
              dari <span className="font-medium">{data.length}</span> hasil
            </p>
          </div>
          <div>
            <nav className="isolate inline-flex -space-x-px rounded-md shadow-sm gap-[8px]">
              {/* Tombol Halaman Pertama */}
              <button
                className="relative inline-flex items-center rounded-md border border-[#EDEDED] bg-white px-2 py-2 text-sm text-[#292929] hover:bg-[#d1d5dc] focus:z-20 opacity-50"
                onClick={() => gotoPage(0)}
                disabled={!canPreviousPage}
              >
                <span className="sr-only">Halaman Pertama</span>
                <ChevronDoubleLeftIcon className="h-4 w-4" aria-hidden="true" />
              </button>
              {/* Tombol Sebelumnya */}
              <button
                className="relative inline-flex items-center rounded-md border border-[#EDEDED] bg-white px-2 py-2 text-sm text-[#292929] hover:bg-[#d1d5dc] focus:z-20 opacity-50"
                onClick={() => previousPage()}
                disabled={!canPreviousPage}
              >
                <span className="sr-only">Sebelumnya</span>
                <ChevronLeftIcon className="h-4 w-4" aria-hidden="true" />
              </button>

              {/* Tampilkan nomor halaman */}
              {pageOptions.map((page, index) => (
                <button
                  key={index}
                  onClick={() => gotoPage(index)}
                  className={`
                    relative inline-flex items-center rounded-md border border-[#EDEDED] px-3.5 py-2 text-sm focus:z-20
                    ${
                      pageIndex === index
                        ? "bg-[#EDF6FF] text-[#0F60FF]"
                        : "bg-white text-[#292929] hover:bg-[#d1d5dc]"
                    }
                  `}
                >
                  {index + 1}
                </button>
              ))}

              {/* Tombol Berikutnya */}
              <button
                className="relative inline-flex items-center rounded-md border border-[#EDEDED] bg-white px-2 py-2 text-sm text-[#292929] hover:bg-[#d1d5dc] focus:z-20 opacity-50"
                onClick={() => nextPage()}
                disabled={!canNextPage}
              >
                <span className="sr-only">Berikutnya</span>
                <ChevronRightIcon className="h-4 w-4" aria-hidden="true" />
              </button>
              {/* Tombol Halaman Terakhir */}
              <button
                className="relative inline-flex items-center rounded-md border border-[#EDEDED] bg-white px-2 py-2 text-sm text-[#292929] hover:bg-[#d1d5dc] focus:z-20 opacity-50"
                onClick={() => gotoPage(pageCount - 1)}
                disabled={!canNextPage}
              >
                <span className="sr-only">Halaman Terakhir</span>
                <ChevronDoubleRightIcon
                  className="h-4 w-4"
                  aria-hidden="true"
                />
              </button>
            </nav>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TabelMonitoringPesanan;
