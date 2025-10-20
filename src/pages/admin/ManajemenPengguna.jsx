import React, { useState, useEffect, useMemo } from "react";
import { Search, PlusCircle, Pencil, Trash2, Info } from "lucide-react";
import Sidebarr from "../../components/admin/Sidebarr";
import HeaderManajemenPengguna from "../../components/admin/header/HeaderManajemenPengguna";
import TabelManajemenPengguna from "../../components/admin/tabel/TabelManajemenPengguna";
import DetailManajemenPengguna from "../../components/admin/detail/DetailManajemenPengguna";
import TambahManajemenPengguna from "../../components/admin/tambah/TambahManajemenPengguna";
import EditManajemenPengguna from "../../components/admin/edit/EditManajemenPengguna";

const ManajemenPengguna = () => {
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [activePage, setActivePage] = useState(() => {
    const savedPage = localStorage.getItem("activePage");
    return savedPage || "pengguna";
  });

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

  const getTextFromReactElement = (element) => {
    if (typeof element === "string") {
      return element;
    }
    if (Array.isArray(element)) {
      return element.map(getTextFromReactElement).join(" ");
    }
    if (element && element.props && element.props.children) {
      return getTextFromReactElement(element.props.children);
    }
    return "";
  };

  const data = useMemo(
    () => [
      {
        user: "Kasir-1",
        email: "kasir-1@gmail.com",
        role: "Kasir",
      },
      {
        user: "Kasir-2",
        email: "kasir-2@gmail.com",
        role: "Kasir",
      },
      {
        user: "Kasir-3",
        email: "kasir-3@gmail.com",
        role: "Kasir",
      },
      {
        user: "Kasir-4",
        email: "kasir-4@gmail.com",
        role: "Kasir",
      },
      {
        user: "Kasir-5",
        email: "kasir-5@gmail.com",
        role: "Kasir",
      },
    ],

    []
  );

  const columns = useMemo(
    () => [
      {
        Header: "Nama Pengguna",
        accessor: "user",
      },
      {
        Header: "Email",
        accessor: "email",
      },
      {
        Header: "Level",
        accessor: "role",
      },
      {
        Header: "Aksi",
        accessor: "aksi",
        disableSortBy: true,
        Cell: ({ row }) => (
          <div className="flex space-x-2">
            <button
              className="bg-[#D7EAFF] text-[#0F60FF] text-xs font-semibold px-3 py-1 rounded-lg flex items-center gap-[5px] transition-all hover:bg-[#0F60FF] hover:text-white transform hover:scale-105"
              onClick={() => setActivePage("detail-pengguna")}
            >
              <Info size={13} /> Detail
            </button>
            <button
              className="bg-[#FFFCEA] text-[#FFA500] text-xs font-semibold px-3 py-1 rounded-lg flex items-center gap-[5px] transition-all hover:bg-[#FFA500] hover:text-white transform hover:scale-105"
              onClick={() => setActivePage("edit-pengguna")}
            >
              <Pencil size={13} /> Edit
            </button>
            <button
              className="bg-[#FEF3F2] text-[#F44336] text-xs font-semibold px-3 py-1 rounded-lg flex items-center gap-[5px] transition-all hover:bg-[#F44336] hover:text-white transform hover:scale-105"
              onClick={() => setActivePage("hapus-pengguna")}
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
    return data.filter(
      (item) =>
        item.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.email.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [data, searchTerm]);

  const renderContent = () => {
    // Tampilkan form Edit
    if (activePage === "edit-pengguna") {
      return <EditManajemenPengguna setActivePage={setActivePage} />;
    }
    // Tampilkan form Tambah
    else if (activePage === "tambah-pengguna") {
      return <TambahManajemenPengguna setActivePage={setActivePage} />;
    }
    // Tampilkan Detail/Hapus (yang saat ini menggunakan DetailContentManajemenPengguna)
    else if (activePage === "detail-pengguna" || activePage === "hapus-pengguna") {
      return <DetailManajemenPengguna setActivePage={setActivePage} />;
    }

    return (
      <div className="p-1">
        <div className="flex flex-col md:flex-row md:items-center md:gap-4 mb-4">
          <div className="flex items-center gap-2 mb-4 md:mb-0">
            <button
              className="bg-[#0F60FF] text-white text-sm font-semibold px-3 py-2 rounded-md flex items-center gap-2 hover:bg-[#0a4aeb] transition-all transform hover:scale-105"
              onClick={() => setActivePage("tambah-pengguna")}
            >
              <PlusCircle size={18} /> Tambah
            </button>
          </div>
          <div className="ml-auto w-full bottom-2 md:w-64 relative">
            <input
              type="search"
              placeholder="Cari Nama & Tipe"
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
        <TabelManajemenPengguna
          columns={columns}
          data={filteredData}
          setActivePage={setActivePage}
        />
      </div>
    );
  };

  return (
    <div className="font-sans flex bg-[#f4f8fc] min-h-screen">
      <Sidebarr
        currentPage={activePage}
        isExpanded={isSidebarExpanded}
        toggleExpand={toggleSidebar}
        onNavLinkClick={handleNavLinkClick}
      />
      <div className="flex-1 flex flex-col overflow-hidden h-screen">
        <HeaderManajemenPengguna title="Manajemen Pengguna" />
        <main className="flex-1 p-6 overflow-y-auto">{renderContent()}</main>
      </div>
    </div>
  );
};
export default ManajemenPengguna;
