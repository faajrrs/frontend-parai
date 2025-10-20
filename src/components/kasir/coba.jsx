import React from "react";
import { Info, ChevronLeft, ChevronRight } from "lucide-react";

const TabelRiwayatPesanan = ({ orders }) => {
  const getStatusClass = (status) => {
    switch (status) {
      case "Selesai":
        return "bg-[#F3FAF3] text-[#4CAF50]";
      case "Dibatalkan":
        return "bg-[#FEF3F2] text-[#F44336]";
      default:
        return "";
    }
  };
// w-[860px] 2xl:w-[1220.39px]
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-md">
      {/* Scrollable Container */}
      <div className="relative overflow-x-auto">
        <table className="w-full table-auto text-left text-[#292929] text-sm">
          <thead className="bg-[#EDEDED] text-[#292929] font-semibold text-sm">
            <tr>
              <th className="w-[180px] px-4 py-3">Waktu Pesanan</th>
              <th className="w-[200px] px-4 py-3">
                Pemesan <br /> (Meja/Kamar)
              </th>
              <th className="w-[150px] px-4 py-3">Metode Pembayaran</th>
              <th className="w-[150px] px-4 py-3">Total Harga</th>
              <th className="w-[120px] px-4 py-3">Status</th>
              <th className="w-[100px] px-4 py-3">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order, index) => (
              <tr key={index} className="border-t border-[#DCDCDC]">
                <td className="px-4 py-3">{order.time}</td>
                <td className="px-4 py-3">{order.customer}</td>
                <td className="px-4 py-3">{order.paymentMethod}</td>
                <td className="px-4 py-3">{order.total}</td>
                <td className="px-4 py-3">
                  <span
                    className={`${getStatusClass(
                      order.status
                    )} text-xs font-semibold px-2 py-1 rounded-lg`}
                  >
                    {order.status}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button className="bg-[#D7EAFF] text-[#0F60FF] text-xs font-semibold px-3 py-1 rounded-[8px] flex items-center gap-[5px]">
                    <Info size={13} /> Detail
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between border-t border-[#DCDCDC] px-4 py-3">
        <div className="hidden sm:flex sm:flex-1 sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-[#292929]">
              Menampilkan <span className="font-medium">1</span> dari{" "}
              <span className="font-medium">10</span> dari{" "}
              <span className="font-medium">55</span> hasil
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

export default TabelRiwayatPesanan;












import React, { useState, useEffect } from "react";
import { Search, ChevronDown } from "lucide-react";
import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import Sidebar from "../../components/kasir/Sidebar";
// Tambahkan baris ini untuk mengimpor komponen HeaderRiwayatPesanan
import HeaderRiwayatPesanan from "../../components/kasir/HeaderRiwayatPesanan";
import TabelRiwayatPesanan from "../../components/kasir/TabelRiwayatPesanan";

const RiwayatPesananKasir = () => {
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(true);
  const [filterStatus, setFilterStatus] = useState("Semua");
  const [searchTerm, setSearchTerm] = useState("");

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
      time: "28 Mei 2024, 15:20 WIB",
      customer: "Bpk. Budi (Meja-12)",
      paymentMethod: "Digital Payments",
      total: "Rp 150.000",
      status: "Selesai",
    },
    {
      time: "28 Mei 2024, 14:10 WIB",
      customer: "Ibu Sari (Meja-08)",
      paymentMethod: "Tunai",
      total: "Rp 275.000",
      status: "Selesai",
    },
    {
      time: "28 Mei 2024, 12:45 WIB",
      customer: "Pak Ahmad (Kamar-015)",
      paymentMethod: "Digital Payments",
      total: "Rp 320.000",
      status: "Selesai",
    },
    {
      time: "28 Mei 2024, 11:30 WIB",
      customer: "Ibu Rina (Meja-05)",
      paymentMethod: "Tunai",
      total: "Rp 180.000",
      status: "Selesai",
    },
    {
      time: "28 Mei 2024, 10:00 WIB",
      customer: "Pak Joko (Kamar-012)",
      paymentMethod: "Digital Payments",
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

  const statusOptions = ["Semua", "Selesai", "Dibatalkan"];

  return (
    <div className="font-sans flex bg-[#f4f8fc] h-screen overflow-hidden">
      <Sidebar
        currentPage="riwayat"
        isExpanded={isSidebarExpanded}
        toggleExpand={toggleSidebar}
      />
      <div className="flex-1 flex flex-col">
        {/* Sekarang HeaderRiwayatPesanan sudah diimpor dan bisa digunakan */}
        <HeaderRiwayatPesanan title="Riwayat Pesanan" />
        <main className="flex-1 overflow-y-auto">
          <section className="p-6">
            <div className="bg-[#f3f6fb] rounded-lg p-1 max-w-full overflow-x-auto">
              <div className="flex flex-col md:flex-row md:items-center md:gap-4">
                <div className="flex items-center gap-2 mb-4 md:mb-0">
                  <label className="text-[#292929] text-sm font-semibold">
                    Filter Status:
                  </label>
                  <Menu as="div" className="relative inline-block text-left">
                    <MenuButton className="inline-flex w-full justify-center gap-x-1.5 rounded-md bg-white px-3 py-2 text-sm font-semibold text-[#292929] shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50">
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
              <TabelRiwayatPesanan orders={filteredOrders} />
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default RiwayatPesananKasir;















            {/* Kategori */}
            <div>
              <label
                htmlFor="kategori"
                className="mb-2 block text-sm font-medium text-[#292929]"
              >
                Kategori
              </label>
              <select
                id="kategori"
                name="kategori"
                value={formData.kategori}
                onChange={handleChange}
                className="w-full bg-white text-sm rounded-md border border-[#DCDCDC] py-2 px-3 text-[#292929] focus:outline-none focus:ring-1 focus:ring-[#0F60FF]"
                required
              >
                <option value="" disabled>
                  Pilih Kategori
                </option>
                {/* Pilihan kategori akan di-map dari data API di aplikasi nyata */}
                <option value="Makanan">Makanan</option>
                <option value="Minuman">Minuman</option>
                <option value="Light Meal">Light Meal</option>
              </select>
            </div>