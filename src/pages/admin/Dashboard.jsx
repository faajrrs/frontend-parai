import React, { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import Sidebarr from "../../components/admin/Sidebarr";
import HeaderDashboard from "../../components/admin/header/HeaderDashboard";
import ContentDashboard from "../../components/admin/ContentDashboard";

const Dashboard = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  // 1. State untuk menentukan apakah sidebar diperluas (untuk UI)
  const [isExpanded, setIsExpanded] = useState(true); // 2. State untuk menentukan apakah pengguna melakukan toggle secara manual
  const [isManualToggle, setIsManualToggle] = useState(false);

  const toggleExpand = () => {
    // Ketika di-toggle secara manual, set isManualToggle menjadi true
    setIsManualToggle(true);
    setIsExpanded((prev) => !prev);
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  useEffect(() => {
    const handleResize = () => {
      // Jika pengguna belum melakukan toggle manual, atau jika layar <= 768px (selalu collapse di mobile)
      if (!isManualToggle || window.innerWidth <= 768) {
        const isMobile = window.innerWidth <= 768;
        const isTabletPortrait =
          window.innerWidth <= 1024 &&
          window.innerWidth > 768 &&
          window.matchMedia("(orientation: portrait)").matches;
        if (isMobile || isTabletPortrait) {
          setIsExpanded(false);
        } else {
          setIsExpanded(true);
        } // Reset manual toggle jika kita kembali ke keadaan default

        if (window.innerWidth > 768) {
          setIsManualToggle(false);
        }
      }
    };

    handleResize();

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [isManualToggle]); // Jalankan ulang saat isManualToggle berubah

  return (
    <div className="font-sans flex bg-[#f4f8fc] min-h-screen">
      <Sidebarr
        currentPage="dashboard"
        isExpanded={isExpanded}
        toggleExpand={toggleExpand}
      />
      <main className="flex-1 flex flex-col overflow-hidden h-screen">
        <HeaderDashboard handleLogout={handleLogout} title="Dashboard" />
        <div className="flex-1 overflow-y-auto hide-scrollbar">
          <ContentDashboard isExpanded={isExpanded} />
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
