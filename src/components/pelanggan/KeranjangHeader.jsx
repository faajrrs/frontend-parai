import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronLeft, faTrashAlt } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";

export default function KeranjangHeader() {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between bg-[#0F60FF] px-4 py-3 sm:py-4">
      <Link to="/menu" aria-label="Back" className="text-white text-2xl transform hover:scale-105">
        <FontAwesomeIcon icon={faChevronLeft} />
      </Link>
      <h1 className="text-white font-bold text-xl sm:text-xl">Keranjang Pesanan</h1>
      <button aria-label="Delete All" className="text-white text-2xl transform hover:scale-105">
        <FontAwesomeIcon icon={faTrashAlt} />
      </button>
    </header>
  );
}
