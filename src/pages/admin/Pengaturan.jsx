import React, { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import Sidebarr from "../../components/admin/Sidebarr";
import HeaderPengaturan from "../../components/admin/header/HeaderPengaturan";
import ContentPengaturan from "../../components/admin/ContentPengaturan";

const Pengaturan = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const [isExpanded, setIsExpanded] = useState(true);

  const toggleExpand = () => {
    setIsExpanded(!isExpanded);
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  useEffect(() => {
    const handleResize = () => {
      const isTablet = window.innerWidth <= 1024 && window.innerWidth > 768;
      const isPortrait = window.matchMedia("(orientation: portrait)").matches;

      if (window.innerWidth <= 768) {
        setIsExpanded(false);
      } else if (isTablet && isPortrait) {
        setIsExpanded(false);
      } else {
        setIsExpanded(true);
      }
    };

    handleResize();

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div className="font-sans flex bg-[#f4f8fc] min-h-screen">
      <Sidebarr
        currentPage="pengaturan"
        isExpanded={isExpanded}
        toggleExpand={toggleExpand}
      />
      <div className="flex-1 flex flex-col overflow-hidden h-screen">
        <main className="flex-1 overflow-hidden overflow-y-auto hide-scrollbar">
          <HeaderPengaturan handleLogout={handleLogout} title="Pengaturan" />
          <ContentPengaturan />
        </main>
      </div>
    </div>
  );
};

export default Pengaturan;
