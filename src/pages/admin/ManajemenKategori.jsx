import React, { useState, useEffect, useMemo } from "react";
import { Search, PlusCircle, Pencil, Trash2 } from "lucide-react";
import Sidebarr from "../../components/admin/Sidebarr";
import HeaderManajemenKategori from "../../components/admin/header/HeaderManajemenKategori";
import TabelManajemenKategori from "../../components/admin/tabel/TabelManajemenKategori";
import TambahManajemenKategori from "../../components/admin/tambah/TambahManajemenKategori";
import EditManajemenKategori from "../../components/admin/edit/EditManajemenKategori";

const ManajemenKategori = () => {
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [activePage, setActivePage] = useState(() => {
    const savedPage = localStorage.getItem("activePage");
    return savedPage || "kategori";
  });

  const [isModalOpenTambah, setIsModalOpenTambah] = useState(false);
  const [isModalOpenEdit, setIsModalOpenEdit] = useState(false);

  const handleNavLinkClick = (e, pageName) => {
    e.preventDefault();
    setActivePage(pageName);
  };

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

  useEffect(() => {
    localStorage.setItem("activePage", activePage);
  }, [activePage]);

  const data = useMemo(
    () => [
      {
        kategori: "Makanan",
      },
      {
        kategori: "Minuman",
      },
      {
        kategori: "Light Meal",
      },
      {
        kategori: "Caffino",
      },
    ],

    []
  );

  const columns = useMemo(
    () => [
      {
        Header: "Kategori",
        accessor: "kategori",
      },
      {
        Header: "Aksi",
        accessor: "aksi",
        disableSortBy: true,

        Cell: ({ row }) => (
          <div className="flex space-x-2">
            <button
              className="bg-[#FFFCEA] text-[#FFA500] text-xs font-semibold px-3 py-1 rounded-lg flex items-center gap-[5px] transition-all hover:bg-[#FFA500] hover:text-white transform hover:scale-105"
              onClick={() => setIsModalOpenEdit(true)}
            >
              <Pencil size={13} /> Edit
            </button>

            <button
              className="bg-[#FEF3F2] text-[#F44336] text-xs font-semibold px-3 py-1 rounded-lg flex items-center gap-[5px] transition-all hover:bg-[#F44336] hover:text-white transform hover:scale-105"
              onClick={() => setActivePage("hapus-kategori")}
            >
              <Trash2 size={13} /> Hapus
            </button>
          </div>
        ),
      },
    ],
    []
  );

  const filteredData = useMemo(() => {
    return data.filter((item) =>
      item.kategori.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [data, searchTerm]);

  return (
    <div className="font-sans flex bg-[#f4f8fc] min-h-screen">
      <Sidebarr
        currentPage="kategori"
        isExpanded={isSidebarExpanded}
        toggleExpand={toggleSidebar}
      />
      <div className="flex-1 flex flex-col overflow-hidden h-screen">
        <HeaderManajemenKategori title="Manajemen Kategori" />
        <main className="flex-1 p-6 overflow-y-auto hide-scrollbar">
          <div className="p-1">
            <div className="flex flex-col md:flex-row md:items-center md:gap-4 mb-4">
              <div className="flex items-center gap-2 mb-4 md:mb-0">
                <button
                  className="bg-[#0F60FF] text-white text-sm font-semibold px-3 py-2 rounded-md flex items-center gap-2 transition-all duration-300 ease-in-out hover:bg-[#0a4aeb] transform hover:scale-105"
                  onClick={() => setIsModalOpenTambah(true)}
                >
                  <PlusCircle size={18} /> Tambah
                </button>
              </div>
              <div className="ml-auto w-full bottom-2 md:w-64 relative">
                <input
                  type="search"
                  placeholder="Cari Kategori"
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
            <TabelManajemenKategori
              columns={columns}
              data={filteredData}
              setActivePage={setActivePage}
            />
          </div>
          {isModalOpenTambah && (
            <TambahManajemenKategori closeModal={() => setIsModalOpenTambah(false)} />
          )}
          {isModalOpenEdit && (
            <EditManajemenKategori closeModal={() => setIsModalOpenEdit(false)} />
          )}
        </main>
      </div>
    </div>
  );
};
export default ManajemenKategori;
