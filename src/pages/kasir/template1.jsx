// import React, { useState, useEffect } from "react";
// import {
//   Bell,
//   User,
//   LogOut,
//   ReceiptText,
//   History,
//   CreditCard,
//   Info,
//   Search,
//   ChevronLeft,
//   ChevronRight,
// } from "lucide-react";

// // Meniru dependensi eksternal agar komponen menjadi mandiri.
// const useAuth = () => ({
//   logout: () => {
//     console.log("Logged out.");
//   },
// });
// const useNavigate = () => (path) => {
//   console.log(`Navigating to ${path}`);
// };

// // Komponen Sidebar yang dipecah
// const Sidebar = ({ currentPage, isExpanded, toggleExpand }) => {
//   const { logout } = useAuth();
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     logout();
//     navigate("/login");
//   };

//   return (
//     <>
//       <style>
//         {`
//         .menu-item-container {
//           position: relative;
//         }

//         .tooltip {
//           position: absolute;
//           left: 100%;
//           top: 50%;
//           transform: translateY(-50%);
//           margin-left: 0.5rem;
//           background-color: rgb(31 41 55);
//           color: white;
//           font-size: 0.875rem;
//           line-height: 1.25rem;
//           border-radius: 0.375rem;
//           padding: 0.25rem 0.5rem;
//           white-space: nowrap;
//           opacity: 0;
//           visibility: hidden;
//           transition: opacity 0.2s ease-in-out, visibility 0.2s ease-in-out;
//           z-index: 50;
//           box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
//         }

//         .menu-item-container:hover .tooltip {
//           opacity: 1;
//           visibility: visible;
//         }
//       `}
//       </style>
//       <aside
//         className={`bg-white flex flex-col border-r border-[#EFEFEF] transition-all duration-300 ${
//           isExpanded ? "w-66" : "w-20"
//         }`}
//       >
//         <div
//           className="flex items-center gap-3 px-6 h-15 border-b border-[#EFEFEF] cursor-pointer"
//           onClick={toggleExpand}
//         >
//           <div className="w-8 h-8 rounded-full bg-[#0F60FF] text-white font-semibold flex items-center justify-center text-base">
//             K
//           </div>
//           {isExpanded && (
//             <span className="font-semibold text-[#292929] text-base select-none">
//               Kasir
//             </span>
//           )}
//         </div>
//         <nav className="flex flex-col mt-4 space-y-1 px-3">
//           <div className="menu-item-container">
//             <a
//               href="#"
//               className={`flex items-center gap-3 py-3 rounded-lg ${
//                 currentPage === "daftar"
//                   ? "bg-[#0F60FF] text-white"
//                   : "text-[#292929] hover:bg-[#f8f8f8]"
//               } font-semibold text-sm select-none no-underline ${
//                 !isExpanded ? "justify-center" : "px-4"
//               }`}
//             >
//               <ReceiptText className="w-5 h-5" />
//               {isExpanded && <span>Daftar Pesanan</span>}
//             </a>
//             {!isExpanded && (
//               <div className="tooltip">
//                 Daftar Pesanan
//               </div>
//             )}
//           </div>
//           <div className="menu-item-container">
//             <a
//               href="#"
//               className={`flex items-center gap-3 py-3 rounded-lg text-[#292929] text-sm hover:bg-[#f8f8f8] select-none no-underline ${
//                 !isExpanded ? "justify-center" : "px-4"
//               }`}
//             >
//               <History className="w-5 h-5" />
//               {isExpanded && <span>Riwayat Pesanan</span>}
//             </a>
//             {!isExpanded && (
//               <div className="tooltip">
//                 Riwayat Pesanan
//               </div>
//             )}
//           </div>
//           <div className="menu-item-container">
//             <a
//               href="#"
//               className={`flex items-center gap-3 py-3 rounded-lg text-[#292929] text-sm hover:bg-[#f8f8f8] select-none no-underline ${
//                 !isExpanded ? "justify-center" : "px-4"
//               }`}
//             >
//               <CreditCard className="w-5 h-5" />
//               {isExpanded && <span>Manajemen Pembayaran</span>}
//             </a>
//             {!isExpanded && (
//               <div className="tooltip">
//                 Manajemen Pembayaran
//               </div>
//             )}
//           </div>
//           <div className="menu-item-container">
//             <button
//               onClick={handleLogout}
//               className={`flex items-center gap-3 py-3 rounded-lg text-[#292929] text-sm hover:bg-[#f8f8f8] select-none no-underline w-full ${
//                 !isExpanded ? "justify-center" : "px-4"
//               }`}
//             >
//               <LogOut className="w-5 h-5" />
//               {isExpanded && <span>Logout</span>}
//             </button>
//             {!isExpanded && (
//               <div className="tooltip">
//                 Logout
//               </div>
//             )}
//           </div>
//         </nav>
//       </aside>
//     </>
//   );
// };

// // Komponen Header yang dipecah
// const Header = ({ title }) => {
//   return (
//     <header className="bg-[#0F60FF] h-15 flex items-center justify-between px-6">
//       <h1 className="text-white font-semibold text-lg select-none">{title}</h1>
//       <div className="flex items-center gap-6">
//         <button className="relative text-white text-xl select-none">
//           <Bell size={24} />
//           <span className="absolute -top-2 -right-1 bg-[#FF0000] text-white text-xs font-semibold rounded-full w-4 h-4 flex items-center justify-center">
//             3
//           </span>
//         </button>
//         <div className="w-8 h-8 rounded-full bg-white text-[#0F60FF] font-semibold flex items-center justify-center text-lg select-none">
//           K
//         </div>
//       </div>
//     </header>
//   );
// };

// // Komponen Tabel Pesanan yang dipecah untuk penggunaan kembali
// const TabelPesanan = ({ orders }) => {
//   const getStatusClass = (status) => {
//     switch (status) {
//       case "Pesanan Baru":
//         return "bg-[#EDF6FF] text-[#0F60FF]";
//       case "Sedang Disiapkan":
//         return "bg-[#F4FAEB] text-[#8BC34A]";
//       case "Dalam Pengantaran":
//         return "bg-[#EEFAFF] text-[#2196F3]";
//       case "Selesai":
//         return "bg-[#F3FAF3] text-[#4CAF50]";
//       case "Dibatalkan":
//         return "bg-[#FEF3F2] text-[#F44336]";
//       default:
//         return "";
//     }
//   };

//   return (
//     <div className="bg-white rounded-lg overflow-hidden shadow-md">
//       <table className="min-w-full table-fixed text-left text-[#292929] text-sm">
//         <thead className="bg-[#EDEDED] text-[#292929] font-semibold text-sm">
//           <tr>
//             <th className="w-[18%] px-4 py-3">Waktu Pesanan</th>
//             <th className="w-[20%] px-6 py-3">
//               Pemesan <br />
//               (Meja/Kamar)
//             </th>
//             <th className="w-[15%] px-3 py-3">Total Harga</th>
//             <th className="w-[12%] px-1 py-3">Status</th>
//             <th className="w-[0%] px-10 py-3">Aksi</th>
//           </tr>
//         </thead>
//         <tbody>
//           {orders.map((order, index) => (
//             <tr key={index} className="border-t border-[#DCDCDC]">
//               <td className="px-4 py-3">{order.time}</td>
//               <td className="px-7 py-3">{order.customer}</td>
//               <td className="px-3 py-3">{order.total}</td>
//               <td className="px-0 py-3">
//                 <span
//                   className={`${getStatusClass(
//                     order.status
//                   )} text-xs font-semibold px-2 py-1 rounded-full`}
//                 >
//                   {order.status}
//                 </span>
//               </td>
//               <td className="px-9 py-3">
//                 <button className="bg-[#D7EAFF] text-[#0F60FF] text-xs font-semibold px-3 py-1 rounded-[8px] flex items-center gap-[5px]">
//                   <Info size={13} /> Detail
//                 </button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//       {/* Paginasi tetap di sini karena terhubung langsung dengan tabel */}
//       <div className="flex items-center justify-between border-t border-[#DCDCDC] px-4 py-3">
//         <div className="hidden sm:flex sm:flex-1 sm:items-center sm:justify-between">
//           <div>
//             <p className="text-sm text-[#292929]">
//               Menampilkan <span className="font-medium">1</span> dari{" "}
//               <span className="font-medium">10</span> dari{" "}
//               <span className="font-medium">97</span> hasil
//             </p>
//           </div>
//           <div>
//             <nav className="isolate inline-flex -space-x-px rounded-md shadow-sm gap-[8px]">
//               <button className="relative inline-flex items-center rounded-md border border-[#EDEDED] bg-white px-2 py-2 text-sm text-[#292929] hover:bg-gray-50 focus:z-20">
//                 <span className="sr-only">Sebelumnya</span>
//                 <ChevronLeft className="h-4 w-4" aria-hidden="true" />
//               </button>
//               <button
//                 aria-current="page"
//                 className="relative z-10 inline-flex items-center rounded-md border border-[#EDEDED] bg-[#EDF6FF] px-3.5 py-2 text-sm text-[#0F60FF] focus:z-20"
//               >
//                 1
//               </button>
//               <button className="relative inline-flex items-center rounded-md border border-[#EDEDED] bg-white px-3.5 py-2 text-sm text-[#292929] hover:bg-gray-50 focus:z-20">
//                 2
//               </button>
//               <button className="relative hidden items-center rounded-md border border-[#EDEDED] bg-white px-3.5 py-2 text-sm text-[#292929] hover:bg-gray-50 focus:z-20 md:inline-flex">
//                 3
//               </button>
//               <span className="relative inline-flex items-center rounded-md border border-[#EDEDED] bg-white px-3.5 py-2 text-sm text-gray-700">
//                 ...
//               </span>
//               <button className="relative hidden items-flex items-center rounded-md border border-[#EDEDED] bg-white px-3.5 py-2 text-sm text-[#292929] hover:bg-gray-50 focus:z-20 md:inline-flex">
//                 8
//               </button>
//               <button className="relative inline-flex items-center rounded-md border border-[#EDEDED] bg-white px-3.5 py-2 text-sm text-[#292929] hover:bg-gray-50 focus:z-20">
//                 9
//               </button>
//               <button className="relative inline-flex items-center rounded-md border border-[#EDEDED] bg-white px-3.5 py-2 text-sm text-[#292929] hover:bg-gray-50 focus:z-20">
//                 10
//               </button>
//               <button className="relative inline-flex items-center rounded-md rounded-r-md border border-[#EDEDED] bg-white px-2 py-2 text-sm text-[#292929] hover:bg-gray-50 focus:z-20">
//                 <span className="sr-only">Berikutnya</span>
//                 <ChevronRight className="h-4 w-4" aria-hidden="true" />
//               </button>
//             </nav>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// // Komponen Halaman utama (Daftar Pesanan)
// const DaftarPesanan = () => {
//   const [isSidebarExpanded, setIsSidebarExpanded] = useState(true);
//   const [filterStatus, setFilterStatus] = useState("Semua");
//   const [searchTerm, setSearchTerm] = useState("");

//   const toggleSidebar = () => {
//     setIsSidebarExpanded(!isSidebarExpanded);
//   };
  
//   useEffect(() => {
//     const handleResize = () => {
//       if (window.innerWidth < 1024) {
//         setIsSidebarExpanded(false);
//       } else {
//         setIsSidebarExpanded(true);
//       }
//     };
//     handleResize();
//     window.addEventListener('resize', handleResize);
//     return () => window.removeEventListener('resize', handleResize);
//   }, []);

//   const orders = [
//     {
//       time: "29 Mei 2024, 10:30 WIB",
//       customer: "Bpk. Budi (Meja-12)",
//       total: "Rp 150.000",
//       status: "Pesanan Baru",
//     },
//     {
//       time: "29 Mei 2024, 10:15 WIB",
//       customer: "Ibu Sari (Meja-08)",
//       total: "Rp 275.000",
//       status: "Sedang Disiapkan",
//     },
//     {
//       time: "29 Mei 2024, 09:45 WIB",
//       customer: "Pak Ahmad (Kamar-015)",
//       total: "Rp 320.000",
//       status: "Dalam Pengantaran",
//     },
//     {
//       time: "29 Mei 2024, 09:30 WIB",
//       customer: "Ibu Rina (Meja-05)",
//       total: "Rp 180.000",
//       status: "Selesai",
//     },
//     {
//       time: "29 Mei 2024, 09:00 WIB",
//       customer: "Pak Joko (Kamar-012)",
//       total: "Rp 225.000",
//       status: "Dibatalkan",
//     },
//   ];

//   const filteredOrders = orders.filter((order) => {
//     const matchesStatus =
//       filterStatus === "Semua" || order.status === filterStatus;
//     const matchesSearch = order.customer
//       .toLowerCase()
//       .includes(searchTerm.toLowerCase());
//     return matchesStatus && matchesSearch;
//   });

//   return (
//     <div className="font-sans flex bg-[#f4f8fc] min-h-screen">
//       <Sidebar
//         currentPage="daftar"
//         isExpanded={isSidebarExpanded}
//         toggleExpand={toggleSidebar}
//       />
//       <main className="flex-1 flex flex-col">
//         <Header title="Daftar Pesanan" />
//         <section className="p-6">
//           <div className="bg-[#f3f6fb] rounded-lg p-1 max-w-full overflow-x-auto">
//             <div className="flex flex-col md:flex-row md:items-center md:gap-4">
//               <div className="flex items-center gap-2 mb-4 md:mb-0">
//                 <label
//                   htmlFor="status"
//                   className="text-[#292929] text-sm font-normal"
//                 >
//                   Filter Status:
//                 </label>
//                 <select
//                   id="status"
//                   className="border border-[#C8C8C8] rounded-md text-sm py-1 px-3 bg-white focus:outline-none focus:ring-2 focus:ring-[#C8C8C8]"
//                   value={filterStatus}
//                   onChange={(e) => setFilterStatus(e.target.value)}
//                 >
//                   <option>Semua</option>
//                   <option>Pesanan Baru</option>
//                   <option>Sedang Disiapkan</option>
//                   <option>Dalam Pengantaran</option>
//                   <option>Selesai</option>
//                   <option>Dibatalkan</option>
//                 </select>
//               </div>
//               <div className="ml-auto w-full bottom-2 md:w-64 relative">
//                 <input
//                   type="search"
//                   placeholder="Cari Pemesan"
//                   className="w-full border border-[#C8C8C8] rounded-md py-2 px-7 text-sm text-[#292929] placeholder-[#C8C8C8] focus:outline-none focus:ring-2 focus:ring-[#C8C8C8] pl-10"
//                   value={searchTerm}
//                   onChange={(e) => setSearchTerm(e.target.value)}
//                 />
//                 <Search
//                   size={20}
//                   className="absolute left-3 top-[9px] text-[#C8C8C8]"
//                 />
//               </div>
//             </div>
//             <TabelPesanan orders={filteredOrders} />
//           </div>
//         </section>
//       </main>
//     </div>
//   );
// };

// export default DaftarPesanan;



















import React, { useState, useEffect } from "react";
import { Search, ChevronDown } from "lucide-react";
import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import Sidebar from "../../components/kasir/Sidebar";
import HeaderDaftarPesanan from "../../components/kasir/HeaderDaftarPesanan";
import TabelDaftarPesanan from "../../components/kasir/TabelDaftarPesanan";
import DaftarPesananDetailContent from "../../components/kasir/DaftarPesananDetailContent";

const DaftarPesanan = () => {
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(true);
  const [filterStatus, setFilterStatus] = useState("Semua");
  const [searchTerm, setSearchTerm] = useState("");
  const [activePage, setActivePage] = useState("daftar-pesanan");

  const toggleSidebar = () => {
    setIsSidebarExpanded(!isSidebarExpanded);
  };

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setIsSidebarExpanded(false);
      } else {
        setIsSidebarExpanded(true);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const orders = [
    {
      time: "29 Mei 2024, 10:30 WIB",
      customer: "Bpk. Budi (Meja-12)",
      total: "Rp 150.000",
      status: "Pesanan Baru",
    },
    {
      time: "29 Mei 2024, 10:15 WIB",
      customer: "Ibu Sari (Meja-08)",
      total: "Rp 275.000",
      status: "Sedang Disiapkan",
    },
    {
      time: "29 Mei 2024, 09:45 WIB",
      customer: "Pak Ahmad (Kamar-015)",
      total: "Rp 320.000",
      status: "Dalam Pengantaran",
    },
    {
      time: "29 Mei 2024, 09:30 WIB",
      customer: "Ibu Rina (Meja-05)",
      total: "Rp 180.000",
      status: "Selesai",
    },
    {
      time: "29 Mei 2024, 09:00 WIB",
      customer: "Pak Joko (Kamar-012)",
      total: "Rp 225.000",
      status: "Dibatalkan",
    },
  ];

  const filteredOrders = orders.filter((order) => {
    const matchesStatus =
      filterStatus === "Semua" || order.status === filterStatus;
    const matchesSearch = order.customer
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const statusOptions = [
    "Semua",
    "Pesanan Baru",
    "Sedang Disiapkan",
    "Dalam Pengantaran",
    "Selesai",
    "Dibatalkan",
  ];

  return (
    <div className="font-sans flex bg-[#f4f8fc] h-screen overflow-hidden">
      <Sidebar
        currentPage="daftar"
        isExpanded={isSidebarExpanded}
        toggleExpand={toggleSidebar}
      />
      <div className="flex-1 flex flex-col">
        <HeaderDaftarPesanan title="Daftar Pesanan" />
        <main className="flex-1 overflow-y-auto">
          <section className="p-6">
            <div className="bg-[#f3f6fb] rounded-lg p-1 max-w-full overflow-x-auto">
              {activePage === "daftar-pesanan" ? (
                <>
                  <div className="flex flex-col md:flex-row md:items-center md:gap-4">
                    <div className="flex items-center gap-2 mb-4 md:mb-0">
                      <label className="text-[#292929] text-sm font-semibold">
                        Filter Status:
                      </label>
                      <Menu as="div" className="relative inline-block text-left">
                        <MenuButton className="inline-flex w-full justify-center gap-x-1.5 rounded-md bg-white px-3 py-2 text-sm font-semibold text-[#292929] shadow-sm ring-1 ring-inset ring-[#d1d5dc] hover:bg-[#f9fafb]">
                          {filterStatus}
                          <ChevronDown
                            aria-hidden="true"
                            className="-mr-1 size-5 text-[#292929]"
                          />
                        </MenuButton>

                        <MenuItems
                          transition
                          className="absolute left-0 z-10 mt-2 w-56 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-[#292929] ring-opacity-5 transition focus:outline-none data-[closed]:scale-95 data-[closed]:transform data-[closed]:opacity-0 data-[enter]:duration-100 data-[leave]:duration-75 data-[enter]:ease-out data-[leave]:ease-in"
                        >
                          <div className="py-1">
                            {statusOptions.map((status) => (
                              <MenuItem key={status}>
                                {({ focus }) => (
                                  <button
                                    onClick={() => setFilterStatus(status)}
                                    className={`
                                      block px-4 py-2 text-sm w-full text-left
                                      ${
                                        focus
                                          ? "bg-[#f8f8f8] text-[#292929]"
                                          : "text-[#292929]"
                                      }
                                    `}
                                >
                                  {status}
                                </button>
                              )}
                            </MenuItem>
                          ))}
                        </div>
                      </MenuItems>
                    </Menu>
                  </div>
                  <div className="ml-auto w-full bottom-2 md:w-64 relative">
                    <input
                      type="search"
                      placeholder="Cari Pemesan"
                      className="w-full bg-white rounded-md shadow-sm py-2 px-7 text-sm text-[#292929] placeholder-[#C8C8C8] focus:outline-none focus:ring-1 focus:ring-[#C8C8C8] pl-10"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <Search
                      size={20}
                      className="absolute left-3 top-[9px] text-[#C8C8C8]"
                    />
                  </div>
                </div>
                <TabelDaftarPesanan
                  orders={filteredOrders}
                  setActivePage={setActivePage}
                />
              </>
            ) : (
              <DaftarPesananDetailContent setActivePage={setActivePage} />
            )}
          </div>
        </section>
      </main>
    </div>
  </div>
  );
};

export default DaftarPesanan;















import React from "react";
import { Info, ChevronLeft, ChevronRight } from "lucide-react";

const TabelDaftarPesanan = ({ orders, setActivePage }) => {
  const getStatusClass = (status) => {
    switch (status) {
      case "Pesanan Baru":
        return "bg-[#EDF6FF] text-[#0F60FF]";
      case "Sedang Disiapkan":
        return "bg-[#F4FAEB] text-[#8BC34A]";
      case "Dalam Pengantaran":
        return "bg-[#EEFAFF] text-[#2196F3]";
      case "Selesai":
        return "bg-[#F3FAF3] text-[#4CAF50]";
      case "Dibatalkan":
        return "bg-[#FEF3F2] text-[#F44336]";
      default:
        return "";
    }
  };

  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-md">
      <table className="min-w-full table-fixed text-left text-[#292929] text-sm">
        <thead className="bg-[#EDEDED] text-[#292929] font-semibold text-sm">
          <tr>
            <th className="w-[18%] px-4 py-3">Waktu Pesanan</th>
            <th className="w-[20%] px-6 py-3">
              Pemesan <br />
              (Meja/Kamar)
            </th>
            <th className="w-[15%] px-3 py-3">Total Harga</th>
            <th className="w-[12%] px-1 py-3">Status</th>
            <th className="w-[0%] px-10 py-3">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order, index) => (
            <tr key={index} className="border-t border-[#DCDCDC]">
              <td className="px-4 py-3">{order.time}</td>
              <td className="px-7 py-3">{order.customer}</td>
              <td className="px-3 py-3">{order.total}</td>
              <td className="px-0 py-3">
                <span
                  className={`${getStatusClass(
                    order.status
                  )} text-xs font-semibold px-2 py-1 rounded-lg`}
                >
                  {order.status}
                </span>
              </td>
              <td className="px-9 py-3">
                <button
                  onClick={() => setActivePage("detail-pesanan")}
                  className="bg-[#D7EAFF] text-[#0F60FF] text-xs font-semibold px-3 py-1 rounded-[8px] flex items-center gap-[5px]"
                >
                  <Info size={13} /> Detail
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {/* Paginasi tetap di sini karena terhubung langsung dengan tabel */}
      <div className="flex items-center justify-between border-t border-[#DCDCDC] px-4 py-3">
        <div className="hidden sm:flex sm:flex-1 sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-[#292929]">
              Menampilkan <span className="font-medium">1</span> dari{" "}
              <span className="font-medium">10</span> dari{" "}
              <span className="font-medium">97</span> hasil
            </p>
          </div>
          <div>
            <nav className="isolate inline-flex -space-x-px rounded-md shadow-sm gap-[8px]">
              <button className="relative inline-flex items-center rounded-md border border-[#EDEDED] bg-white px-2 py-2 text-sm text-[#292929] hover:bg-gray-50 focus:z-20">
                <span className="sr-only">Sebelumnya</span>
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                aria-current="page"
                className="relative z-10 inline-flex items-center rounded-md border border-[#EDEDED] bg-[#EDF6FF] px-3.5 py-2 text-sm text-[#0F60FF] focus:z-20"
              >
                1
              </button>
              <button className="relative inline-flex items-center rounded-md border border-[#EDEDED] bg-white px-3.5 py-2 text-sm text-[#292929] hover:bg-gray-50 focus:z-20">
                2
              </button>
              <button className="relative hidden items-center rounded-md border border-[#EDEDED] bg-white px-3.5 py-2 text-sm text-[#292929] hover:bg-gray-50 focus:z-20 md:inline-flex">
                3
              </button>
              <span className="relative inline-flex items-center rounded-md border border-[#EDEDED] bg-white px-3.5 py-2 text-sm text-gray-700">
                ...
              </span>
              <button className="relative hidden items-flex items-center rounded-md border border-[#EDEDED] bg-white px-3.5 py-2 text-sm text-[#292929] hover:bg-gray-50 focus:z-20 md:inline-flex">
                8
              </button>
              <button className="relative inline-flex items-center rounded-md border border-[#EDEDED] bg-white px-3.5 py-2 text-sm text-[#292929] hover:bg-gray-50 focus:z-20">
                9
              </button>
              <button className="relative inline-flex items-center rounded-md border border-[#EDEDED] bg-white px-3.5 py-2 text-sm text-[#292929] hover:bg-gray-50 focus:z-20">
                10
              </button>
              <button className="relative inline-flex items-center rounded-md rounded-r-md border border-[#EDEDED] bg-white px-2 py-2 text-sm text-[#292929] hover:bg-gray-50 focus:z-20">
                <span className="sr-only">Berikutnya</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </nav>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TabelDaftarPesanan;