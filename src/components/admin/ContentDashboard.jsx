import React, { useRef } from "react";
import { LineChart, Shapes, Hamburger, Users, List } from "lucide-react";
import GrafikBatangDashboard from "../../components/admin/GrafikBatangDashboard";
import GrafikPieDashboard from "../../components/admin/GrafikPieDashboard";

const ContentDashboard = ({ isExpanded }) => {
  // Ref untuk Grafik Batang (Pendapatan)
  const chartComponentRef = useRef(null); // Data List Item Terlaris (Disesuaikan dengan data Pie Chart)

  const topItemsList = [
    { name: "Ayam Goreng", units: 180, color: "#133895" },
    { name: "Tuna Bakar", units: 120, color: "#0A4AEB" },
    { name: "Nasi Goreng", units: 90, color: "#2882FF" },
    { name: "Sate Lilit", units: 70, color: "#50A7FF" },
    { name: "Nasi Uduk", units: 40, color: "#90CFFF" },
  ]; // Handler untuk tombol ekspor Grafik Batang

  const handleExportClick = () => {
    if (chartComponentRef.current) {
      chartComponentRef.current.showExportMenu();
    }
  };

  return (
    <section className="p-6 flex flex-col space-y-4 overflow-x-auto hide-scrollbar">
      <div
        className={`grid grid-cols-1 md:grid-cols-2 gap-6 ${
          isExpanded ? "lg:grid-cols-2 xl:grid-cols-4" : "lg:grid-cols-4"
        }`}
      >
        {/* Summary Metrics Section */}
        <div className="bg-white rounded-lg h-28 shadow-md p-3 flex justify-between">
          <div className="flex flex-col">
            <span className="text-xs lg:text-sm text-[#292929] select-none">
              Pesanan Hari Ini
            </span>

            <span className="font-bold text-3xl mt-1 text-[#292929] select-none pt-[20px]">
              30
            </span>
          </div>
          <LineChart className="h-8 w-8 text-[#0F3CBE]" />
        </div>

        <div className="bg-white rounded-lg h-28 shadow-md p-3 flex justify-between">
          <div className="flex flex-col">
            <span className="text-xs lg:text-sm text-[#292929] select-none">
              Manajemen Kategori
            </span>

            <span className="font-bold text-3xl mt-1 text-[#292929] select-none pt-[20px]">
              30
            </span>
          </div>
          <Shapes className="h-8 w-8 text-[#0F3CBE]" />
        </div>

        <div className="bg-white rounded-lg h-28 shadow-md p-3 flex justify-between">
          <div className="flex flex-col">
            <span className="text-xs lg:text-sm text-[#292929] select-none">
              Manajemen Item
            </span>

            <span className="font-bold text-3xl mt-1 text-[#292929] select-none pt-[20px]">
              30
            </span>
          </div>
          <Hamburger className="h-8 w-8 text-[#0F3CBE]" />
        </div>

        <div className="bg-white rounded-lg h-28 shadow-md p-3 flex justify-between">
          <div className="flex flex-col">
            <span className="text-xs lg:text-sm text-[#292929] select-none">
              Manajemen Pengguna
            </span>

            <span className="font-bold text-3xl mt-1 text-[#292929] select-none pt-[20px]">
              30
            </span>
          </div>
          <Users className="h-8 w-8 text-[#0F3CBE]" />
        </div>
      </div>
      
      {/* Data Visualization Section */}
      <div className="flex flex-col xl:flex-row gap-6">
        {/* Card Jumlah Pendapatan Per Bulan (Grafik Batang)*/}
        <div className="bg-white rounded-lg shadow-md p-4 xl:w-2/3 min-w-0 flex flex-col h-full">
          <div className="flex justify-between items-center">
            <span className="font-semibold text-lg text-[#292929] select-none">
              Jumlah Pendapatan Per Bulan
            </span>

            <button
              aria-label="Menu"
              className="bg-[#edf6ff] text-[#0F60FF] rounded-md p-2 hover:bg-[#b9dcff] focus:outline-none focus:ring-2 focus:ring-[#50a7ff]"
              onClick={handleExportClick}
            >
              <List className="w-5 h-5" />
            </button>
          </div>

          <p className="font-bold text-base text-[#4CAF50] pb-4 select-none">
            Rp. 7.852.000
          </p>

          <div className="w-full flex-grow">
            <GrafikBatangDashboard ref={chartComponentRef} />
          </div>
        </div>

        {/* Card 5 Item Terlaris (Grafik Pie) */}
        <div className="bg-white rounded-lg shadow-md p-4 w-full xl:w-1/3 h-full">
          <span className="font-semibold text-[#292929] select-none">
            5 Item Terlaris
          </span>

          <div className="w-full h-auto my-1">
            <GrafikPieDashboard />
          </div>

          <ul className="text-xs text-[#292929] space-y-2 select-none pt-2 border-t mt-4">
            {topItemsList.map((item, index) => (
              <li key={index} className="flex items-center gap-2">
                <span
                  className="w-2 h-2 rounded-full inline-block"
                  style={{ backgroundColor: item.color }}
                ></span>
                {item.name}
                <span className="ml-auto font-medium text-sm text-[#292929]">
                  {item.units} Item
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default ContentDashboard;