import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronLeft } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";

export default function DetailHeader() {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-center bg-[#0F60FF] px-4 py-3 sm:py-4">
      <Link 
        to="/riwayatpesanan" 
        aria-label="Back" 
        className="text-white text-2xl absolute left-6 transform hover:scale-105"
      >
        <FontAwesomeIcon icon={faChevronLeft} />
      </Link>
      
      <h1 className="text-white font-bold text-xl sm:text-xl">
        Detail Pesanan
      </h1>
    </header>
  );
}