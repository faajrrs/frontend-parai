import React from "react";
import {
  Bell,
  User,
  LogOut,
  ReceiptText,
  History,
  CreditCard,
  Info,
  Search,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom"; 

// Meniru dependensi eksternal agar komponen menjadi mandiri.
const useAuth = () => ({
  logout: () => {
    console.log("Logged out.");
  },
});
// const useNavigate = () => (path) => {
//   console.log(`Navigating to ${path}`);
// };

const Sidebar = ({ currentPage, isExpanded, toggleExpand }) => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    // Hapus activePage dari localStorage saat logout
    localStorage.removeItem("activePage");
    logout();
    navigate("/login");
  };

  // Fungsi untuk menghapus item dari localStorage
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
          width: 274px;
          {/* width: 264px; */}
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
          <div className="w-8 h-8 rounded-full bg-[#0F60FF] text-white font-semibold flex items-center justify-center text-base">
            K
          </div>
          {isExpanded && (
            <span className="font-semibold text-[#292929] text-base select-none transition-opacity duration-300">
              Kasir
            </span>
          )}
        </div>
        <nav className="flex flex-col mt-4 space-y-1 px-3">
          <div className="menu-item-container">
            <a
              href="/daftarpesanan"
              onClick={handleNavigationClick}
              className={`flex items-center gap-3 py-3 rounded-lg text-sm select-none no-underline ${
                currentPage === "daftar"
                  ? "bg-[#0F60FF] text-white font-semibold"
                  : "text-[#292929] hover:bg-[#f8f8f8] font-normal"
              } ${!isExpanded ? "justify-center" : "px-4"}`}
            >
              <ReceiptText className="w-5 h-5" />
              {isExpanded && (
                <span className="transition-opacity duration-300">
                  Daftar Pesanan
                </span>
              )}
            </a>
            {!isExpanded && <div className="tooltip">Daftar Pesanan</div>}
          </div>
          <div className="menu-item-container">
            <a
              href="/riwayatpesanankasir"
              onClick={handleNavigationClick}
              className={`flex items-center gap-3 py-3 rounded-lg text-sm select-none no-underline ${
                currentPage === "riwayat"
                  ? "bg-[#0F60FF] text-white font-semibold"
                  : "text-[#292929] hover:bg-[#f8f8f8] font-normal"
              } ${!isExpanded ? "justify-center" : "px-4"}`}
            >
              <History className="w-5 h-5" />
              {isExpanded && (
                <span className="transition-opacity duration-300">
                  Riwayat Pesanan
                </span>
              )}
            </a>
            {!isExpanded && <div className="tooltip">Riwayat Pesanan</div>}
          </div>
          <div className="menu-item-container">
            <a
              href="/manajemenpembayaran"
              onClick={handleNavigationClick}
              className={`flex items-center gap-3 py-3 rounded-lg text-sm select-none no-underline ${
                currentPage === "pembayaran"
                  ? "bg-[#0F60FF] text-white font-semibold"
                  : "text-[#292929] hover:bg-[#f8f8f8] font-normal"
              } ${!isExpanded ? "justify-center" : "px-4"}`}
            >
              <CreditCard className="w-5 h-5" />
              {isExpanded && (
                <span className="transition-opacity duration-300">
                  Manajemen Pembayaran
                </span>
              )}
            </a>
            {!isExpanded && <div className="tooltip">Manajemen Pembayaran</div>}
          </div>
          <div className="menu-item-container">
            <button
              onClick={handleLogout}
              className={`flex items-center gap-3 py-3 rounded-lg text-[#292929] text-sm hover:bg-[#f8f8f8] font-normal select-none no-underline w-full ${
                !isExpanded ? "justify-center" : "px-4"
              }`}
            >
              <LogOut className="w-5 h-5" />
              {isExpanded && (
                <span className="transition-opacity duration-300">Logout</span>
              )}
            </button>
            {!isExpanded && <div className="tooltip">Logout</div>}
          </div>
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;