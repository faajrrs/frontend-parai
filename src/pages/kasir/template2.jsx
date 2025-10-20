import React from "react";
import { ChevronLeft } from "lucide-react";
import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";

const DaftarPesananDetailContent = ({ setActivePage }) => {
  const statusOptions = [
    "Sedang Disiapkan",
    "Dalam Pengantaran",
    "Selesai",
    "Dibatalkan",
  ];

  const [currentStatus, setCurrentStatus] = React.useState("Pesanan Baru");

  return (
    <main className="flex-1 overflow-auto">
      {/* Header Section with Back Button */}
      <div className="flex items-center gap-3 bg-[#EDEDED] rounded-t-lg p-[10px]">
        <button
          onClick={() => setActivePage("daftar-pesanan")}
          aria-label="Kembali"
          className="text-[#292929]"
        >
          <ChevronLeft size={30} />
        </button>
        <h2 className="font-semibold text-[#292929] text-base">
          Detail Daftar Pesanan
        </h2>
      </div>
      <section className="bg-white rounded-b-lg pt-7 pl-7 pr-7 pb-30 max-w-5xl mx-auto shadow-lg">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Left side */}
          <div className="flex-1 space-y-6">
            <div>
              <label
                htmlFor="waktu-pesanan"
                className="block mb-1 font-semibold text-sm text-[#292929]"
              >
                Waktu Pesanan
              </label>
              <input
                id="waktu-pesanan"
                type="text"
                readOnly
                value="29 Mei 2024, 10:30 WIB"
                className="w-full text-sm bg-[#EDEDED] rounded-lg py-3 px-4 text-[#292929] cursor-not-allowed border-none focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="nomer-kontak"
                className="block mb-1 text-sm font-semibold text-[#292929]"
              >
                Nomor Kontak
              </label>
              <input
                id="nomer-kontak"
                type="text"
                readOnly
                value="082534534553"
                className="w-full text-sm bg-[#EDEDED] rounded-lg py-3 px-4 text-[#292929] cursor-not-allowed border-none focus:outline-none"
              />
            </div>

            <div>
              <label className="block mb-1 text-sm font-semibold text-[#292929]">
                Pesanan
              </label>
              <div className="bg-white rounded-lg border-2 border-[#EDEDED] divide-y-2 divide-[#EDEDED]">
                <div className="flex justify-between items-start px-4 py-3">
                  <div>
                    <p className="font-semibold text-sm text-[#292929]">
                      Nasi Goreng Telur
                    </p>
                    <p className="text-xs italic text-[#292929] mt-[-11px] mb-[-0px]">
                      Catatan: Pedas Manis
                    </p>
                  </div>
                  <p className="text-[#118C4F] font-semibold text-sm">
                    Rp. 15.000
                  </p>
                </div>
                <div className="flex justify-between items-center px-4 py-3">
                  <p className="font-semibold text-sm text-[#292929]">Kentang Goreng</p>
                  <p className="text-[#118C4F] font-semibold text-sm">
                    Rp. 9.000
                  </p>
                </div>
                <div className="flex justify-between items-start px-4 py-3 rounded-b-lg">
                  <div>
                    <p className="font-semibold text-sm text-[#292929]">Teh</p>
                    <p className="text-xs italic text-[#292929] mt-[-11px] mb-[-0px]">
                      Catatan: Pakai Es
                    </p>
                  </div>
                  <p className="text-[#118C4F] font-semibold text-sm">
                    Rp. 3.000
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 mt-6">
              <button className="flex items-center gap-2 bg-[#0F60FF] hover:bg-[#0D50DF] text-white font-semibold text-sm px-6 py-3 rounded-lg">
                SIMPAN PERUBAHAN
              </button>
              <button className="flex items-center gap-2 bg-[#118C4F] hover:bg-[#0E7A44] text-white font-semibold text-sm px-6 py-3 rounded-lg">
                CETAK STRUK
              </button>
            </div>
          </div>

          {/* Right side */}
          <div className="w-full md:w-80 flex flex-col gap-6">
            <div>
              <label
                htmlFor="nama-pemesan"
                className="block mb-1 font-semibold text-sm text-[#292929]"
              >
                Nama Pemesan
              </label>
              <input
                id="nama-pemesan"
                type="text"
                readOnly
                value="Bpk. Budi"
                className="w-full text-sm bg-[#EDEDED] rounded-lg py-3 px-4 text-[#292929] cursor-not-allowed border-none focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="nomor-meja"
                className="block mb-1 font-semibold text-sm text-[#292929]"
              >
                Nomor Meja / Kamar
              </label>
              <input
                id="nomor-meja"
                type="text"
                readOnly
                value="Meja-12"
                className="w-full text-sm bg-[#EDEDED] rounded-lg py-3 px-4 text-[#292929] cursor-not-allowed border-none focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="harga-total"
                className="block mb-1 font-semibold text-sm text-[#292929]"
              >
                Harga Total
              </label>
              <input
                id="harga-total"
                type="text"
                readOnly
                value="Rp 150.000"
                className="w-full text-sm bg-[#EDEDED] rounded-lg py-3 px-4 text-[#292929] cursor-not-allowed border-none focus:outline-none"
              />
            </div>

            {/* Dropdown Status Section */}
            <div>
              <label className="block mb-1 font-semibold text-sm text-[#292929]">
                Status
              </label>
              <Menu as="div" className="relative inline-block w-full">
                <MenuButton className="inline-flex w-full justify-between items-center rounded-md bg-white px-4 py-2 text-sm font-semibold text-[#292929] shadow-sm ring-1 ring-inset ring-[#292929] hover:bg-[#292929]">
                  {currentStatus}
                  <i className="fas fa-chevron-down text-lg"></i>
                </MenuButton>
                <MenuItems
                  transition
                  className="absolute left-0 z-10 mt-1 w-full origin-top-right rounded-md bg-white shadow-lg ring-1 ring-[#292929] ring-opacity-5 transition focus:outline-none data-[closed]:scale-95 data-[closed]:transform data-[closed]:opacity-0 data-[enter]:duration-100 data-[leave]:duration-75 data-[enter]:ease-out data-[leave]:ease-in"
                >
                  <div className="py-1">
                    {statusOptions.map((status) => (
                      <MenuItem key={status}>
                        {({ focus }) => (
                          <button
                            onClick={() => setCurrentStatus(status)}
                            className={`${
                              focus
                                ? "bg-[#EDEDED] text-[#292929]"
                                : "text-[#292929]"
                            } group flex w-full items-center px-4 py-2 text-sm`}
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
          </div>
        </div>
      </section>
    </main>
  );
};

export default DaftarPesananDetailContent;















<div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-[#292929]">
          Detail Pesanan #12345
        </h2>
        <div className="flex items-center gap-2 mt-4 md:mt-0">
          <span className="text-sm font-normal text-[#292929]">
            Status:
          </span>
          <Menu as="div" className="relative inline-block text-left">
            <MenuButton className="inline-flex w-full justify-center gap-x-1.5 rounded-md bg-white px-3 py-2 text-sm font-semibold text-[#292929] shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50">
              {currentStatus}
              <ChevronLeft size={16} className="-mr-1 h-5 w-5 text-[#292929]" aria-hidden="true" />
            </MenuButton>

            <MenuItems
              transition
              className="absolute right-0 z-10 mt-2 w-56 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-[#292929] ring-opacity-5 transition focus:outline-none data-[closed]:scale-95 data-[closed]:transform data-[closed]:opacity-0 data-[enter]:duration-100 data-[leave]:duration-75 data-[enter]:ease-out data-[leave]:ease-in"
            >
              <div className="py-1">
                {statusOptions.map((status) => (
                  <MenuItem key={status}>
                    {({ focus }) => (
                      <button
                        onClick={() => setCurrentStatus(status)}
                        className={`block w-full text-left px-4 py-2 text-sm
                          ${focus ? "bg-[#f8f8f8] text-[#292929]" : "text-[#292929]"}`}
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
      </div>
      {/* Placeholder for order details */}
      <div className="p-4 border border-gray-200 rounded-md mt-4">
        <p className="text-sm text-gray-600">
          **Konten detail pesanan akan ditampilkan di sini.**
        </p>
        <p className="text-sm text-gray-600">
          Informasi seperti daftar item, harga, total, dan catatan khusus.
        </p>
      </div>