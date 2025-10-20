import React from "react";
import {
  ChevronLeft,
  Timer,
  Phone,
  User,
  Table,
  DollarSign,
  CreditCard,
  Printer,
  Save
} from "lucide-react";
import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";

const DetailContentManajemenPembayaran = ({ setActivePage }) => {
  const [currentStatus, setCurrentStatus] = React.useState(
    "Menunggu Verifikasi"
  );
  const statusOptions = [
    "Menunggu Verifikasi",
    "Terverifikasi",
    "Menunggu Konfirmasi",
    "Terkonfirmasi",
  ];

  return (
    <div>
      <div className="bg-[#EDEDED] rounded-t-lg overflow-hidden shadow-md p-3 min-w-full">
        <button
          onClick={() => setActivePage("manajemen-pembayaran")}
          className="text-[#292929] font-semibold flex items-center gap-2 text-base"
        >
          <ChevronLeft size={30} />
          Detail Manajemen Pembayaran
        </button>
      </div>

      <div className="pt-4 pl-6 pr-6 pb-4 bg-white rounded-b-lg">
        <div className="overflow-x-auto hide-scrollbar">
          <div className="flex flex-col md:flex-row gap-8 min-w-full pb-19">
            {/* Left side */}
            <div className="w-87 lg:w-[33.48125rem] xl:w-[41rem] flex flex-col gap-6 flex-none">
              {/* Waktu Pesanan */}
              <div>
                <label
                  htmlFor="waktu-pesanan"
                  className="mb-2 block text-sm font-medium text-[#292929]"
                >
                  Waktu Pesanan
                </label>
                <div className="relative">
                  <input
                    id="waktu-pesanan"
                    type="text"
                    readOnly
                    value="29 Mei 2024, 10:30 WIB"
                    className="w-full bg-[#f8f8f8] text-sm rounded-md border border-[#f8f8f8] py-2 pr-3 pl-12 text-[#292929] cursor-not-allowed border-none focus:outline-none"
                  />
                  <span className="absolute top-[27px] left-4 -translate-y-1/2">
                    <Timer className="w-4 h-4 text-[#989898]" />
                  </span>
                </div>
              </div>

              {/* Nomer Kontak */}
              <div>
                <label
                  htmlFor="nomer-kotak"
                  className="mb-2 block text-sm font-medium text-[#292929]"
                >
                  Nomer Kontak
                </label>
                <div className="relative">
                  <input
                    id="nomer-kotak"
                    type="number"
                    readOnly
                    value="082534534553"
                    className="w-full bg-[#f8f8f8] text-sm rounded-md border border-[#f8f8f8] py-2 pr-3 pl-12 text-[#292929] cursor-not-allowed border-none focus:outline-none"
                  />
                  <span className="absolute top-[27px] left-4 -translate-y-1/2">
                    <Phone className="w-4 h-4 text-[#989898]" />
                  </span>
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-[#292929]">
                  Pesanan
                </label>
                <div className="bg-white rounded-lg border-2 border-[#EDEDED] divide-y-2 divide-[#EDEDED] max-h-64 overflow-y-auto hide-scrollbar">
                  <div className="flex justify-between items-start px-3 pt-2 py-3">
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
                  <div className="flex justify-between items-center px-3 pt-2 py-3">
                    <p className="font-semibold text-sm text-[#292929]">
                      Kentang Goreng
                    </p>
                    <p className="text-[#118C4F] font-semibold text-sm">
                      Rp. 9.000
                    </p>
                  </div>
                  <div className="flex justify-between items-start px-3 pt-2 py-3">
                    <div>
                      <p className="font-semibold text-sm text-[#292929]">
                        Teh
                      </p>
                      <p className="text-xs italic text-[#292929] mt-[-11px] mb-[-0px]">
                        Catatan: Pakai Es
                      </p>
                    </div>
                    <p className="text-[#118C4F] font-semibold text-sm">
                      Rp. 3.000
                    </p>
                  </div>
                  {/* Contoh item tambahan untuk mengaktifkan scroll */}
                  <div className="flex justify-between items-start px-3 pt-2 py-3">
                    <div>
                      <p className="font-semibold text-sm text-[#292929]">
                        Kopi Susu
                      </p>
                      <p className="text-xs italic text-[#292929] mt-[-11px] mb-[-0px]">
                        Catatan: Panas
                      </p>
                    </div>
                    <p className="text-[#118C4F] font-semibold text-sm">
                      Rp. 8.000
                    </p>
                  </div>
                  <div className="flex justify-between items-start px-3 pt-2 py-3">
                    <div>
                      <p className="font-semibold text-sm text-[#292929]">
                        Roti Bakar
                      </p>
                      <p className="text-xs italic text-[#292929] mt-[-11px] mb-[-0px]">
                        Catatan: Keju coklat
                      </p>
                    </div>
                    <p className="text-[#118C4F] font-semibold text-sm">
                      Rp. 12.000
                    </p>
                  </div>
                </div>
              </div>

              {/* Button */}
              <div className="flex flex-wrap">
                <button className="flex items-center justify-center gap-2 bg-[#0F60FF] hover:bg-[#0D50DF] text-white font-semibold text-sm px-3 w-full py-2.5 rounded-lg">
                  <Save size={23} /> Simpan Perubahan
                </button>
              </div>
            </div>

            {/* Right side */}
            <div className="w-87 lg:w-[33.48125rem] xl:w-[41rem] flex flex-col gap-6 flex-none">
              {/* Nama Pemesan */}
              <div>
                <label
                  htmlFor="nama-pemesan"
                  className="mb-2 block text-sm font-medium text-[#292929]"
                >
                  Nama Pemesan
                </label>
                <div className="relative">
                  <input
                    id="nama-pemesan"
                    type="text"
                    readOnly
                    value="Bpk. Budi"
                    className="w-full bg-[#f8f8f8] text-sm rounded-md border border-[#f8f8f8] py-2 pr-3 pl-12 text-[#292929] cursor-not-allowed border-none focus:outline-none"
                  />
                  <span className="absolute top-[27px] left-4 -translate-y-1/2">
                    <User className="w-4 h-4 text-[#989898]" />
                  </span>
                </div>
              </div>

              {/* Nomor Meja / Kamar */}
              <div>
                <label
                  htmlFor="nomor-tempat"
                  className="mb-2 block text-sm font-medium text-[#292929]"
                >
                  Nomor Meja / Kamar
                </label>
                <div className="relative">
                  <input
                    id="nomor-tempat"
                    type="text"
                    readOnly
                    value="Meja-12"
                    className="w-full bg-[#f8f8f8] text-sm rounded-md border border-[#f8f8f8] py-2 pr-3 pl-12 text-[#292929] cursor-not-allowed border-none focus:outline-none"
                  />
                  <span className="absolute top-[27px] left-4 -translate-y-1/2">
                    <Table className="w-4 h-4 text-[#989898]" />
                  </span>
                </div>
              </div>

              {/* Pembayaran */}
              <div>
                <label
                  htmlFor="pembayaran"
                  className="mb-2 block text-sm font-medium text-[#292929]"
                >
                  Metode Pembayaran
                </label>
                <div className="relative">
                  <input
                    id="pembayaran"
                    type="text"
                    readOnly
                    value="Digital Payments"
                    className="w-full bg-[#f8f8f8] text-sm rounded-md border border-[#f8f8f8] py-2 pr-3 pl-12 text-[#292929] cursor-not-allowed border-none focus:outline-none"
                  />
                  <span className="absolute top-[27px] left-4 -translate-y-1/2">
                    <CreditCard className="w-4 h-4 text-[#989898]" />
                  </span>
                </div>
              </div>

              {/* Harga Total */}
              <div>
                <label
                  htmlFor="harga-total"
                  className="mb-2 block text-sm font-medium text-[#292929]"
                >
                  Harga Total
                </label>
                <div className="relative">
                  <input
                    id="harga-total"
                    type="text"
                    readOnly
                    value="Rp 150.000"
                    className="w-full bg-[#f8f8f8] text-sm rounded-md border border-[#f8f8f8] py-2 pr-3 pl-12 text-[#292929] cursor-not-allowed border-none focus:outline-none"
                  />
                  <span className="absolute top-[27px] left-4 -translate-y-1/2">
                    <DollarSign className="w-4 h-4 text-[#989898]" />
                  </span>
                </div>
              </div>

              {/* Dropdown Status Section */}
              <div>
                <label className="mb-2 block text-sm font-medium text-[#292929]">
                  Status
                </label>
                <Menu as="div" className="relative inline-block w-full">
                  <MenuButton className="inline-flex w-full justify-between items-center rounded-md bg-white px-4 py-2 text-sm font-semibold text-[#292929] shadow-sm ring-1 ring-inset ring-[#292929] hover:bg-[#292929]">
                    {currentStatus}
                    <i className="fas fa-chevron-down text-lg"></i>
                  </MenuButton>
                  <MenuItems
                    transition
                    className="absolute left-0 z-10 mt-1 w-full origin-top-right rounded-md bg-white drop-shadow-lg ring-1 ring-[#292929] ring-opacity-5 transition focus:outline-none data-[closed]:scale-95 data-[closed]:transform data-[closed]:opacity-0 data-[enter]:duration-100 data-[leave]:duration-75 data-[enter]:ease-out data-[leave]:ease-in"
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
        </div>
      </div>
    </div>
  );
};

export default DetailContentManajemenPembayaran;
