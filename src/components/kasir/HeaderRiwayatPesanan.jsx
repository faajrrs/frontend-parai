import React from "react";
import { Bell } from "lucide-react";
import { useNavigate } from "react-router-dom"; // Import useNavigate

const HeaderRiwayatPesanan = ({ title }) => {
  const navigate = useNavigate();

  const handleGoToDaftarPesanan = () => {
    // Navigasi ke halaman Daftar Pesanan
    navigate("/daftarpesanan");
  };

  const handleGoToProfile = () => {
    // Navigasi ke halaman Profile
    navigate("/profile");
  };

  return (
    <header className="sticky top-0 z-10 w-full bg-[#0F60FF] h-15 flex items-center justify-between px-6">
      <h1 className="text-white font-semibold text-lg select-none">{title}</h1>
      <div className="flex items-center gap-6">
        <button
          className="relative text-white text-xl select-none"
          onClick={handleGoToDaftarPesanan} // Tambahkan handler ke Bell
        >
          <Bell size={24} />
          <span className="absolute -top-2 -right-1 bg-[#FF0000] text-white text-xs font-semibold rounded-full w-4 h-4 flex items-center justify-center">
            3
          </span>
        </button>
        <div
          className="w-8 h-8 rounded-full bg-white text-[#0F60FF] font-semibold flex items-center justify-center text-lg select-none cursor-pointer"
          onClick={handleGoToProfile} // Tambahkan handler ke Foto Profil
        >
          K
        </div>
      </div>
    </header>
  );
};

export default HeaderRiwayatPesanan;