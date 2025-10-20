import React from "react";
import { LogOut } from "lucide-react";

// Header component
const HeaderManajemenPengguna = ({ handleLogout, title }) => {
  return (
    <header className="sticky top-0 z-10 bg-[#0F60FF] flex items-center justify-between px-6 h-15">
      <h1 className="text-white font-semibold text-lg select-none">{title}</h1>
      <button
        onClick={handleLogout}
        className="flex items-center gap-2 px-3 py-2 rounded-lg font-semibold text-white hover:bg-[#0a4aeb] text-sm select-none"
      >
        <LogOut className="w-5 h-5" />
        Logout
      </button>
    </header>
  );
};

export default HeaderManajemenPengguna;
