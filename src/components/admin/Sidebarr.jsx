import React, { useEffect } from "react";
import {
  LayoutDashboard,
  LineChart,
  Utensils,
  Shapes,
  Hamburger,
  MapPin,
  Users,
  FileText,
  Settings,
  ChevronRight,
} from "lucide-react";

const Sidebarr = ({
  currentPage,
  isExpanded,
  toggleExpand,
  onNavLinkClick,
}) => {
  // Use a function to initialize state from localStorage
  const getInitialMenuState = () => {
    // Check if we are in a browser environment to use localStorage
    if (typeof window !== "undefined") {
      const storedState = localStorage.getItem("isMenuOpen");
      return storedState ? JSON.parse(storedState) : false;
    }
    return false;
  };

  const [isMenuOpen, setIsMenuOpen] = React.useState(getInitialMenuState);

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("isMenuOpen", JSON.stringify(isMenuOpen));
    }
  }, [isMenuOpen]);

  useEffect(() => {
    if (currentPage === "kategori" || currentPage === "item") {
      setIsMenuOpen(true);
    }
  }, [currentPage]);

  const toggleMenu = (e) => {
    e.preventDefault();
    setIsMenuOpen(!isMenuOpen);
  };

  // Fungsi untuk menghapus item dari localStorage saat navigasi
  const handleNavigationClick = () => {
    localStorage.removeItem("activePage");
  };

  return (
    <>
      <style>
        {`
        .menu-item-container {
            position: relative;
          }
      
          .tooltip {
            position: absolute;
            left: 100%;
            top: 50%;
            transform: translateY(-50%);
            margin-left: 0.5rem;
            background-color: rgb(31 41 55);
            color: white;
            font-size: 0.875rem;
            line-height: 1.25rem;
            border-radius: 0.375rem;
            padding: 0.25rem 0.5rem;
            white-space: nowrap;
            opacity: 0;
            visibility: hidden;
            transition: opacity 0.2s ease-in-out, visibility 0.2s ease-in-out;
            box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
          }
      
          .menu-item-container:hover .tooltip {
            opacity: 1;
            visibility: visible;
          }
      
          /* Kelas untuk menggeser sidebar */
          .sidebar-expanded {
            width: 264px;
          }
          .sidebar-collapsed {
            width: 80px;
          }
        `}
      </style>
      <aside
        className={`sticky top-0 h-screen bg-white flex flex-col border-r border-[#EFEFEF] transition-all duration-300 z-[1050] ${
          isExpanded ? "sidebar-expanded" : "sidebar-collapsed"
        }`}
      >
        <div
          className="flex items-center gap-3 px-6 h-15 border-b border-[#EFEFEF] cursor-pointer"
          onClick={toggleExpand}
        >
          <div className="w-8 h-8 rounded-full bg-[#0F60FF] text-white flex items-center justify-center font-semibold text-base">
            A
          </div>
          {isExpanded && (
            <span className="font-semibold text-[#292929] text-base select-none transition-opacity duration-300">
              Admin
            </span>
          )}
        </div>
        <nav className="flex flex-col mt-4 space-y-1 px-3">
          {/* Dashboard */}
          <div className="menu-item-container">
            <a
              href="/dashboard"
              onClick={handleNavigationClick}
              className={`flex items-center gap-3 py-3 rounded-lg text-sm select-none no-underline ${
                currentPage === "dashboard"
                  ? "bg-[#0F60FF] text-white font-semibold"
                  : "text-[#292929] hover:bg-[#f8f8f8] font-normal"
              } ${!isExpanded ? "justify-center" : "px-4"}`}
            >
              <LayoutDashboard className="w-5 h-5" />
              {isExpanded && (
                <span className="transition-opacity duration-300">
                  Dashboard
                </span>
              )}
            </a>
            {!isExpanded && <div className="tooltip">Dashboard</div>}
          </div>

          {/* Monitoring Pesanan */}
          <div className="menu-item-container">
            <a
              href="/monitoringpesanan"
              onClick={handleNavigationClick}
              className={`flex items-center gap-3 py-3 rounded-lg text-sm select-none no-underline ${
                currentPage === "monitoring" ||
                currentPage === "detail-monitoring"
                  ? "bg-[#0F60FF] text-white font-semibold"
                  : "text-[#292929] hover:bg-[#f8f8f8] font-normal"
              } ${!isExpanded ? "justify-center" : "px-4"}`}
            >
              <LineChart className="w-5 h-5" />
              {isExpanded && (
                <span className="transition-opacity duration-300">
                  Monitoring Pesanan
                </span>
              )}
            </a>
            {!isExpanded && <div className="tooltip">Monitoring Pesanan</div>}
          </div>

          {/* Mengelola Menu */}
          <div className="menu-item-container">
            <a
              href="#"
              className={`flex items-center justify-between py-3 rounded-lg text-[#292929] hover:bg-[#f8f8f8] text-sm select-none no-underline ${
                isMenuOpen ? "bg-[#ffffff] text-[#292929]" : ""
              } ${!isExpanded ? "justify-center" : "px-4"}`}
              onClick={toggleMenu}
            >
              <div
                className={`flex items-center gap-3 ${
                  !isExpanded ? "justify-center w-full" : ""
                }`}
              >
                <Utensils className="w-5 h-5" />
                {isExpanded && (
                  <span className="transition-opacity duration-300">
                    Mengelola Menu
                  </span>
                )}
              </div>
              {isExpanded && (
                <ChevronRight
                  size={20}
                  className={`text-[#292929] transform transition-transform duration-200 ${
                    isMenuOpen ? "rotate-45" : ""
                  }`}
                />
              )}
            </a>
            {!isExpanded && <div className="tooltip">Mengelola Menu</div>}
          </div>

          {/* Sub-menu untuk Mengelola Menu */}
          {isExpanded && (
            <div className={`${isMenuOpen ? "block" : "hidden"} pl-3`}>
              <a
                href="/manajemenkategori"
                onClick={handleNavigationClick}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm select-none no-underline ${
                  currentPage === "kategori"
                    ? "bg-[#0F60FF] text-white font-semibold"
                    : "text-[#292929] hover:bg-[#f8f8f8] font-normal"
                } ${!isExpanded ? "justify-center" : "px-4"}`}
              >
                <Shapes className="w-5 h-5" />
                {isExpanded && (
                  <span className="transition-opacity duration-300">
                    Manajemen Kategori
                  </span>
                )}
              </a>
              <a
                href="/manajemenitem"
                onClick={handleNavigationClick}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm select-none no-underline ${
                  currentPage === "item" ||
                  currentPage === "tambah-item" ||
                  currentPage === "detail-item" ||
                  currentPage === "edit-item"
                    ? "bg-[#0F60FF] text-white font-semibold"
                    : "text-[#292929] hover:bg-[#f8f8f8] font-normal"
                } ${!isExpanded ? "justify-center" : "px-4"}`}
              >
                <Hamburger className="w-5 h-5" />
                {isExpanded && (
                  <span className="transition-opacity duration-300">
                    Manajemen Item
                  </span>
                )}
              </a>
            </div>
          )}

          {/* Manajemen Lokasi */}
          <div className="menu-item-container">
            <a
              href="/manajemenlokasi"
              onClick={handleNavigationClick}
              className={`flex items-center gap-3 py-3 rounded-lg text-sm select-none no-underline ${
                currentPage === "lokasi" || currentPage === "detail-lokasi"
                  ? "bg-[#0F60FF] text-white font-semibold"
                  : "text-[#292929] hover:bg-[#f8f8f8] font-normal"
              } ${!isExpanded ? "justify-center" : "px-4"}`}
            >
              <MapPin className="w-5 h-5" />
              {isExpanded && (
                <span className="transition-opacity duration-300">
                  Manajemen Lokasi
                </span>
              )}
            </a>
            {!isExpanded && <div className="tooltip">Manajemen Lokasi</div>}
          </div>

          {/* Manajemen Pengguna */}
          <div className="menu-item-container">
            <a
              href="/manajemenpengguna"
              onClick={handleNavigationClick}
              className={`flex items-center gap-3 py-3 rounded-lg text-sm select-none no-underline ${
                currentPage === "pengguna" ||
                currentPage === "tambah-pengguna" ||
                currentPage === "detail-pengguna" ||
                currentPage === "edit-pengguna"
                  ? "bg-[#0F60FF] text-white font-semibold"
                  : "text-[#292929] hover:bg-[#f8f8f8] font-normal"
              } ${!isExpanded ? "justify-center" : "px-4"}`}
            >
              <Users className="w-5 h-5" />
              {isExpanded && (
                <span className="transition-opacity duration-300">
                  Manajemen Pengguna
                </span>
              )}
            </a>
            {!isExpanded && <div className="tooltip">Manajemen Pengguna</div>}
          </div>

          {/* Laporan */}
          <div className="menu-item-container">
            <a
              href="/laporan"
              onClick={handleNavigationClick}
              className={`flex items-center gap-3 py-3 rounded-lg text-sm select-none no-underline ${
                currentPage === "laporan"
                  ? "bg-[#0F60FF] text-white font-semibold"
                  : "text-[#292929] hover:bg-[#f8f8f8] font-normal"
              } ${!isExpanded ? "justify-center" : "px-4"}`}
            >
              <FileText className="w-5 h-5" />
              {isExpanded && (
                <span className="transition-opacity duration-300">Laporan</span>
              )}
            </a>
            {!isExpanded && <div className="tooltip">Laporan</div>}
          </div>

          {/* Pengaturan */}
          <div className="menu-item-container">
            <a
              href="/pengaturan"
              onClick={handleNavigationClick}
              className={`flex items-center gap-3 py-3 rounded-lg text-sm select-none no-underline ${
                currentPage === "pengaturan"
                  ? "bg-[#0F60FF] text-white font-semibold"
                  : "text-[#292929] hover:bg-[#f8f8f8] font-normal"
              } ${!isExpanded ? "justify-center" : "px-4"}`}
            >
              <Settings className="w-5 h-5" />
              {isExpanded && (
                <span className="transition-opacity duration-300">
                  Pengaturan
                </span>
              )}
            </a>
            {!isExpanded && <div className="tooltip">Pengaturan</div>}
          </div>
        </nav>
      </aside>
    </>
  );
};

export default Sidebarr;
