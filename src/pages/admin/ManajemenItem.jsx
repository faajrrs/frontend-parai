import React, { useState, useEffect, useMemo } from "react";
import { Search, PlusCircle, Pencil, Trash2, Info } from "lucide-react";
import Sidebarr from "../../components/admin/Sidebarr";
import HeaderManajemenItem from "../../components/admin/header/HeaderManajemenItem";
import TabelManajemenItem from "../../components/admin/tabel/TabelManajemenItem";
import DetailManajemenItem from "../../components/admin/detail/DetailManajemenItem";
import TambahManajemenItem from "../../components/admin/tambah/TambahManajemenItem";
import EditManajemenItem from "../../components/admin/edit/EditManajemenItem";

const ManajemenItem = () => {
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [activePage, setActivePage] = useState(() => {
    const savedPage = localStorage.getItem("activePage");
    return savedPage || "item";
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
        item: "Sate Ayam",
        kategori: "Makanan",
        harga: "Rp 30.000",
        diskon: "0%",
      },
      {
        item: "Nasi Goreng Telur",
        kategori: "Makanan",
        harga: "Rp 20.000",
        diskon: "25%",
      },
      {
        item: "Teh",
        kategori: "Minuman",
        harga: "Rp 8.000",
        diskon: "62.5%",
      },
      {
        item: "Pisang Goreng",
        kategori: "Light Meal",
        harga: "Rp 12.000",
        diskon: "0%",
      },
      {
        item: "Jeruk",
        kategori: "Minuman",
        harga: "Rp 8.000",
        diskon: "0%",
      },
    ],

    []
  );

  const columns = useMemo(
    () => [
      {
        Header: "Item",
        accessor: "item",
      },
      {
        Header: "Kategori",
        accessor: "kategori",
      },
      {
        Header: "Harga",
        accessor: "harga",
      },
      {
        Header: "Diskon",
        accessor: "diskon",
      },
      {
        Header: "Aksi",
        accessor: "aksi",
        disableSortBy: true,
        Cell: ({ row }) => (
          <div className="flex space-x-2">
            <button
              className="bg-[#D7EAFF] text-[#0F60FF] text-xs font-semibold px-3 py-1 rounded-lg flex items-center gap-[5px] transition-all hover:bg-[#0F60FF] hover:text-white transform hover:scale-105"
              onClick={() => setActivePage("detail-item")}
            >
              <Info size={13} /> Detail
            </button>
            <button
              className="bg-[#FFFCEA] text-[#FFA500] text-xs font-semibold px-3 py-1 rounded-lg flex items-center gap-[5px] transition-all hover:bg-[#FFA500] hover:text-white transform hover:scale-105"
              onClick={() => setActivePage("edit-item")}
            >
              <Pencil size={13} /> Edit
            </button>
            <button
              className="bg-[#FEF3F2] text-[#F44336] text-xs font-semibold px-3 py-1 rounded-lg flex items-center gap-[5px] transition-all hover:bg-[#F44336] hover:text-white transform hover:scale-105"
              onClick={() => setActivePage("hapus-item")}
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
        item.item.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.kategori.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [data, searchTerm]);

  const renderContent = () => {
    // Tampilkan form Edit
    if (activePage === "edit-item") {
      return <EditManajemenItem setActivePage={setActivePage} />;
    }
    // Tampilkan form Tambah
    else if (activePage === "tambah-item") {
      return <TambahManajemenItem setActivePage={setActivePage} />;
    }
    // Tampilkan Detail/Hapus (yang saat ini menggunakan DetailManajemenItem)
    else if (activePage === "detail-item" || activePage === "hapus-item") {
      return <DetailManajemenItem setActivePage={setActivePage} />;
    }

    return (
      <div className="p-1">
        <div className="flex flex-col md:flex-row md:items-center md:gap-4 mb-4">
          <div className="flex items-center gap-2 mb-4 md:mb-0">
            <button
              className="bg-[#0F60FF] text-white text-sm font-semibold px-3 py-2 rounded-md flex items-center gap-2 hover:bg-[#0a4aeb] transition-all transform hover:scale-105"
              onClick={() => setActivePage("tambah-item")}
            >
              <PlusCircle size={18} /> Tambah
            </button>
          </div>
          <div className="ml-auto w-full bottom-2 md:w-64 relative">
            <input
              type="search"
              placeholder="Cari Item & Kategori"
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
        <TabelManajemenItem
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
        <HeaderManajemenItem title="Manajemen Item" />
        <main className="flex-1 p-6 overflow-y-auto hide-scrollbar">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default ManajemenItem;
