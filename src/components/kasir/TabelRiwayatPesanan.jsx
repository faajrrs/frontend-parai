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
import { Info } from "lucide-react";
import '../../assets/css/index.css';

// Asumsikan komponen Button, PageButton, dan StatusPill sudah ada
// const Button = ({ children, onClick, disabled, className }) => (
//   <button
//     onClick={onClick}
//     disabled={disabled}
//     className={`px-4 py-2 text-sm font-medium text-[#292929] bg-[#d1d5dc] border border-gray-300 rounded-md hover:bg-gray-100 ${
//       disabled ? "opacity-50 cursor-not-allowed" : ""
//     } ${className}`}
//   >
//     {children}
//   </button>
// );

// const PageButton = ({ children, onClick, disabled, className }) => (
//   <button
//     onClick={onClick}
//     disabled={disabled}
//     className={`relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium text-gray-700 hover:bg-[#d1d5dc] ${
//       disabled ? "opacity-50 cursor-not-allowed" : ""
//     } ${className}`}
//   >
//     {children}
//   </button>
// );

const StatusPill = ({ value }) => {
  // Ubah status ke lowercase untuk pencocokan yang konsisten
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
      // Tambahkan default case jika status tidak cocok
      colorClass = "bg-gray-100 text-gray-700";
  }

  // Gabungkan kelas dasar dengan kelas warna yang dipilih
  const className = `px-3 py-1 font-semibold text-xs rounded-[8px] shadow-sm ${colorClass}`;

  return <span className={className}>{value}</span>;
};

// Modifikasi TabelRiwayatPesanan
function TabelRiwayatPesanan({ columns, data, setActivePage }) {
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
        {/* Kontainer untuk scroll horizontal */}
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
                          className="px-10 py-3 text-left text-sm font-semibold text-[#292929]"
                          {...column.getHeaderProps(
                            column.getSortByToggleProps()
                          )}
                          key={column.id}
                        >
                          <div className="flex items-center justify-between">
                            {column.render("Header")}
                            <span>
                              {column.isSorted ? (
                                column.isSortedDesc ? (
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="w-4 h-4 text-[#292929]"
                                    viewBox="0 0 20 20"
                                    fill="currentColor"
                                  >
                                    <path
                                      fillRule="evenodd"
                                      d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                                      clipRule="evenodd"
                                    />
                                  </svg>
                                ) : (
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="w-4 h-4 text-[#292929]"
                                    viewBox="0 0 20 20"
                                    fill="currentColor"
                                  >
                                    <path
                                      fillRule="evenodd"
                                      d="M14.707 12.707a1 1 0 01-1.414 0L10 9.414l-3.293 3.293a1 1 0 01-1.414-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 010 1.414z"
                                      clipRule="evenodd"
                                    />
                                  </svg>
                                )
                              ) : (
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  className="w-4 h-4 text-[#292929] opacity-0 group-hover:opacity-100"
                                  viewBox="0 0 20 20"
                                  fill="currentColor"
                                >
                                  <path
                                    fillRule="evenodd"
                                    d="M10 3a1 1 0 01.707.293l3 3a1 1 0 01-1.414 1.414L10 5.414 7.707 7.707a1 1 0 01-1.414-1.414l3-3A1 1 0 0110 3zm-3.707 9.293a1 1 0 011.414 0L10 14.586l2.293-2.293a1 1 0 011.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z"
                                    clipRule="evenodd"
                                  />
                                </svg>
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
                              className="px-10 py-3 whitespace-nowrap font-normal text-sm text-[#292929]"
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
                className="relative inline-flex items-center rounded-md border border-[#EDEDED] bg-white px-2 py-2 text-sm text-[#292929] hover:bg-[#d1d5dc] focus:z-20 disabled:opacity-50 disabled:cursor-not-allowed"
                onClick={() => gotoPage(0)}
                disabled={!canPreviousPage}
              >
                <span className="sr-only">Halaman Pertama</span>
                <ChevronDoubleLeftIcon className="h-4 w-4" aria-hidden="true" />
              </button>
              {/* Tombol Sebelumnya */}
              <button
                className="relative inline-flex items-center rounded-md border border-[#EDEDED] bg-white px-2 py-2 text-sm text-[#292929] hover:bg-[#d1d5dc] focus:z-20 disabled:opacity-50 disabled:cursor-not-allowed"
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
                className="relative inline-flex items-center rounded-md border border-[#EDEDED] bg-white px-2 py-2 text-sm text-[#292929] hover:bg-[#d1d5dc] focus:z-20 disabled:opacity-50 disabled:cursor-not-allowed"
                onClick={() => nextPage()}
                disabled={!canNextPage}
              >
                <span className="sr-only">Berikutnya</span>
                <ChevronRightIcon className="h-4 w-4" aria-hidden="true" />
              </button>
              {/* Tombol Halaman Terakhir */}
              <button
                className="relative inline-flex items-center rounded-md border border-[#EDEDED] bg-white px-2 py-2 text-sm text-[#292929] hover:bg-[#d1d5dc] focus:z-20 disabled:opacity-50 disabled:cursor-not-allowed"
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

export default TabelRiwayatPesanan;
