import React, { useState, useEffect, useMemo } from "react";
import { Search, RotateCcw, FileDown } from "lucide-react";
import Sidebarr from "../../components/admin/Sidebarr";
import HeaderLaporan from "../../components/admin/header/HeaderLaporan";
import TabelLaporan from "../../components/admin/tabel/TabelLaporan";
import TanggalLaporan from "../../components/admin/TanggalLaporan";

const Laporan = () => {
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const [selectedStartDate, setSelectedStartDate] = useState(null);
  const [selectedEndDate, setSelectedEndDate] = useState(null);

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

  // Fungsi pembantu untuk format tanggal ke DD/MM/YYYY
  const formatDate = (dateString) => {
    if (!dateString) return "";
    const [year, month, day] = dateString.split("-");
    return `${day}/${month}/${year}`;
  };

  // Fungsi untuk menampilkan input tanggal (menjadi string yang dihitung)
  const displayDateRange = useMemo(() => {
    if (selectedStartDate && selectedEndDate) {
      return `${formatDate(selectedStartDate)} - ${formatDate(
        selectedEndDate
      )}`;
    } else if (selectedStartDate) {
      // Jika hanya satu tanggal dipilih, tampilkan tanggal itu
      return formatDate(selectedStartDate);
    } else {
      return "dd / mm / yyy";
    }
  }, [selectedStartDate, selectedEndDate]);

  const handleResetFilter = () => {
    setSelectedStartDate(null);
    setSelectedEndDate(null);
    setSearchTerm("");
    setIsPickerOpen(false);
  };

  const data = useMemo(
    () => [
      {
        date: "2024-01-06",
        item: "Nasi Goreng Telur",
        jumlah: "20",
        harga: "Rp. 20.000",
        diskon: "25%",
        total: "Rp. 300.000",
      },
      {
        date: "2024-04-11",
        item: "Teh",
        jumlah: "31",
        harga: "Rp. 8.000",
        diskon: "62.5%",
        total: "Rp. 93.000",
      },
      {
        date: "2025-01-01",
        item: "Jeruk",
        jumlah: "12",
        harga: "Rp. 8.000",
        diskon: "0%",
        total: "Rp. 96.000",
      },
      {
        date: "2025-04-01",
        item: "Kentang Goreng",
        jumlah: "5",
        harga: "Rp. 9.000",
        diskon: "0%",
        total: "Rp. 45.000",
      },
      {
        date: "2025-04-01",
        item: "Sate Ayam",
        jumlah: "15",
        harga: "Rp. 30.000",
        diskon: "0%",
        total: "Rp. 450.000",
      },
      {
        date: "2025-08-21",
        item: "Jasmine Tea",
        jumlah: "40",
        harga: "Rp. 15.000",
        diskon: "0%",
        total: "Rp. 600.000",
      },
      {
        date: "2025-12-15",
        item: "Nasi Rames",
        jumlah: "15",
        harga: "Rp. 15.000",
        diskon: "0%",
        total: "Rp. 225.000",
      },
    ],
    []
  );

  const columns = useMemo(
    () => [
      { Header: "Tanggal", accessor: "date" },
      { Header: "Nama Item Menu", accessor: "item" },
      { Header: "Jumlah Terjual", accessor: "jumlah" },
      { Header: "Harga Satuan (Rp)", accessor: "harga" },
      { Header: "Diskon (%)", accessor: "diskon" },
      { Header: "Total (Rp)", accessor: "total" },
    ],
    []
  );

  const filteredData = useMemo(() => {
    return data.filter((item) => {
      // 1. Filter Pencarian Teks
      const matchesSearch = item.item
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      
      // 2. Filter Tanggal (hanya diterapkan jika kedua tanggal dipilih)
      if (!selectedStartDate || !selectedEndDate) {
        return matchesSearch; // Cukup gunakan filter pencarian jika filter tanggal tidak lengkap
      }

      // Konversi tanggal string ke objek Date untuk perbandingan
      const itemDate = new Date(item.date);
      const startDate = new Date(selectedStartDate);
      const endDate = new Date(selectedEndDate);

      // Normalisasi waktu untuk perbandingan inklusif (agar mencakup seluruh hari terakhir)
      startDate.setHours(0, 0, 0, 0);
      endDate.setHours(23, 59, 59, 999);
      itemDate.setHours(0, 0, 0, 0); // Normalisasi item date juga

      const matchesDateRange = itemDate >= startDate && itemDate <= endDate;

      return matchesSearch && matchesDateRange;
    });
  }, [data, searchTerm, selectedStartDate, selectedEndDate]);

  return (
    <div className="font-sans flex bg-[#f4f8fc] min-h-screen">
      <Sidebarr
        currentPage="laporan"
        isExpanded={isSidebarExpanded}
        toggleExpand={toggleSidebar}
      />

      <div className="flex-1 flex flex-col overflow-hidden h-screen">
        <HeaderLaporan title="Laporan" />
        <main className="flex-1 p-6 overflow-y-auto">
          <div className="p-1">
            <div className="flex flex-col md:flex-row md:items-center md:gap-4 mb-4">
              {/* Komponen Filter Tanggal yang baru */}
              <div className="flex items-center gap-2 mb-4 md:mb-0">
                <label className="text-[#292929] text-sm font-semibold">
                  Filter Tanggal:
                </label>
                <TanggalLaporan
                  selectedStartDate={selectedStartDate}
                  selectedEndDate={selectedEndDate}
                  setSelectedStartDate={setSelectedStartDate}
                  setSelectedEndDate={setSelectedEndDate}
                  isOpen={isPickerOpen}
                  setIsOpen={setIsPickerOpen}
                  updateInput={displayDateRange} // Menggunakan state hasil perhitungan dari Laporan.jsx
                />
              </div>

              {/* Tombol Reset */}
              <div className="flex items-center gap-2 mb-4 md:mb-0">
                <button
                  className="bg-[#FF0000] text-white border-1 border-[#EFEFEF] text-sm font-semibold px-3 py-2 rounded-md flex items-center gap-2 hover:bg-[#d70000] hover:text-white"
                  onClick={handleResetFilter}
                >
                  <RotateCcw size={18} /> Reset
                </button>
              </div>

              {/* Tombol Export & Search */}
              <div className="flex items-center gap-3 mb-4 md:mb-0 w-full md:w-auto md:ml-auto">
                <button className="bg-[#118c4f] text-white border-1 border-[#EFEFEF] text-sm font-semibold px-3 py-2 rounded-md flex items-center gap-2 hover:bg-[#12693e] hover:text-white hover:border-none">
                  <FileDown size={18} /> Export
                </button>
                <div className="w-full md:w-64 relative">
                  <input
                    type="search"
                    placeholder="Cari Nama Item Menu"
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
            </div>
            <TabelLaporan columns={columns} data={filteredData} />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Laporan;