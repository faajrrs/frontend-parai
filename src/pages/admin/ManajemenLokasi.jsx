import React, { useState, useEffect, useMemo } from "react";
import { Search, PlusCircle, Pencil, Trash2, QrCode } from "lucide-react";
import Sidebarr from "../../components/admin/Sidebarr";
import HeaderManajemenLokasi from "../../components/admin/header/HeaderManajemenLokasi";
import TabelManajemenLokasi from "../../components/admin/tabel/TabelManajemenLokasi";
import TambahManajemenLokasi from "../../components/admin/tambah/TambahManajemenLokasi";
import EditManajemenLokasi from "../../components/admin/edit/EditManajemenLokasi";

const ManajemenLokasi = () => {
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [activePage, setActivePage] = useState(() => {
    const savedPage = localStorage.getItem("activePage");
    return savedPage || "lokasi";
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
        lokasi: "Meja-01",
        tipe: "Meja",
      },
      {
        lokasi: "Meja-05",
        tipe: "Meja",
      },
      {
        lokasi: "Kamar-101",
        tipe: "Kamar",
      },
      {
        lokasi: "Meja-10",
        tipe: "Meja",
      },
      {
        lokasi: "Kamar-205",
        tipe: "Kamar",
      },
    ],

    []
  );

  const columns = useMemo(
    () => [
      {
        Header: "Nama Lokasi",
        accessor: "lokasi",
      },
      {
        Header: "Tipe Lokasi",
        accessor: "tipe",
      },
      {
        Header: "Aksi",
        accessor: "aksi",
        disableSortBy: true,
        Cell: ({ row }) => (
          <div className="flex space-x-2">
            <button
              className="bg-[#D7EAFF] text-[#0F60FF] text-xs font-semibold px-3 py-1 rounded-lg flex items-center gap-[5px] transition-all hover:bg-[#0F60FF] hover:text-white transform hover:scale-105"
              onClick={() => setActivePage("qrcode-lokasi")}
            >
              <QrCode size={13} /> Cetak Qr Code
            </button>
            <button
              className="bg-[#FFFCEA] text-[#FFA500] text-xs font-semibold px-3 py-1 rounded-lg flex items-center gap-[5px] transition-all hover:bg-[#FFA500] hover:text-white transform hover:scale-105"
              onClick={() => setIsModalOpenEdit(true)}
            >
              <Pencil size={13} /> Edit
            </button>
            <button
              className="bg-[#FEF3F2] text-[#F44336] text-xs font-semibold px-3 py-1 rounded-lg flex items-center gap-[5px] transition-all hover:bg-[#F44336] hover:text-white transform hover:scale-105"
              onClick={() => setActivePage("hapus-lokasi")}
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
        item.lokasi.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.tipe.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [data, searchTerm]);

  const renderContent = () => {
    if (activePage === "tambah-lokasi") {
      return <TambahManajemenLokasi setActivePage={setActivePage} />;
    } else if (activePage === "edit-lokasi" || activePage === "hapus-lokasi") {
      return <TambahManajemenLokasi setActivePage={setActivePage} />;
    }

    return (
      <div className="p-1">
        <div className="flex flex-col md:flex-row md:items-center md:gap-4 mb-4">
          <div className="flex items-center gap-2 mb-4 md:mb-0">
            <button
              className="bg-[#0F60FF] text-white text-sm font-semibold px-3 py-2 rounded-md flex items-center gap-2 hover:bg-[#0a4aeb] transition-all transform hover:scale-105"
              onClick={() => setIsModalOpenTambah(true)}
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
        <TabelManajemenLokasi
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
        <HeaderManajemenLokasi title="Manajemen Lokasi" />
        <main className="flex-1 p-6 overflow-y-auto">{renderContent()}</main>
        {isModalOpenTambah && (
          <TambahManajemenLokasi closeModal={() => setIsModalOpenTambah(false)} />
        )}
        {isModalOpenEdit && (
          <EditManajemenLokasi closeModal={() => setIsModalOpenEdit(false)} />
        )}
      </div>
    </div>
  );
};
export default ManajemenLokasi;
