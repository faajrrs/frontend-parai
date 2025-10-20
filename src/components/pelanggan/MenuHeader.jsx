import React, { useState, useRef, useEffect } from "react";
import Logo from "../../assets/img/logo.png";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBowlFood,
  faHistory,
  faHome,
  faShoppingCart,
} from "@fortawesome/free-solid-svg-icons";

const MenuHeader = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navRef = useRef(null);
  const [navHeight, setNavHeight] = useState(0);

  const toggleMenu = () => setIsOpen((prev) => !prev);

  useEffect(() => {
    if (navRef.current) {
      setNavHeight(navRef.current.scrollHeight);
    }
  }, [navRef, navRef.current?.scrollHeight]);

  return (
    <header className="relative bg-white z-50">
      <div className="flex items-center justify-between px-4 sm:px-6 md:px-8 py-4">
        <Link to="/">
          <img
            src={Logo}
            alt="Logo Parai"
            className="w-[120px] h-[50px] object-contain cursor-pointer"
          />
        </Link>
        <div className="flex items-center space-x-6">
          <div className="relative cursor-pointer">
            <Link to="/riwayatpesanan" aria-label="Back">
              <FontAwesomeIcon icon={faShoppingCart} className="text-xl text-[#292929] transform hover:scale-105" />
            </Link>
            <div className="absolute -top-3 -right-2 bg-[#FF0000] text-white text-xs font-semibold rounded-full w-4 h-4 flex items-center justify-center">
              3
            </div>
          </div>
          <button
            aria-label="Menu"
            onClick={toggleMenu}
            className="space-y-1.5 lg:hidden"
          >
            <span
              className={`block w-8 h-0.5 bg-[#292929] transition-all duration-300 ease-in-out delay-75 ${
                isOpen ? "rotate-45 translate-y-1.5" : ""
              }`}
            />
            <span
              className={`block w-8 h-0.5 bg-[#292929] transition-all duration-300 ease-in-out delay-75 ${
                isOpen ? "rotate-16 -translate-y-11/12" : ""
              }`}
            />
            <span
              className={`block w-8 h-0.5 bg-[#292929] transition-all duration-300 ease-in-out delay-75 ${
                isOpen ? "-rotate-35 -translate-y-1.5" : ""
              }`}
            />
          </button>
        </div>
      </div>
      <nav
        ref={navRef}
        className={`overflow-hidden bg-white shadow-md transition-all duration-300 ease-in-out ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
        style={{
          maxHeight: isOpen ? `${navHeight}px` : "0px",
        }}
      >
        <ul className="flex flex-col pl-4 pr-6">
          <Link to="/" className="no-underline text-[#292929]">
            <li className="px-4 py-3 rounded-lg hover:bg-[#F5F5F5] flex items-center space-x-2">
              <FontAwesomeIcon icon={faHome} className="text-xl text-[#292929]"/>
              <span style={{color: "#292929"}} >Beranda</span>
            </li>
          </Link>
          <Link to="/menu" className="no-underline text-[#292929]">
            <li className="px-4 py-3 rounded-lg hover:bg-[#F5F5F5] flex items-center space-x-2">
              {/* <FontAwesomeIcon icon={faBowlFood} className="text-xl" /> */}
              <span className="material-symbols-outlined text-2xl text-[#292929]" >
                lunch_dining
              </span>
              <span style={{color: "#292929"}} >Menu Kami</span>
            </li>
          </Link>
          <Link to="/riwayatpesanan" className="no-underline text-[#292929]">
            <li className="px-4 py-3 rounded-lg hover:bg-[#F5F5F5] flex items-center space-x-2">
              <FontAwesomeIcon icon={faHistory} className="text-xl text-[#292929]" />
              <span style={{color: "#292929"}} >Riwayat Saya</span>
            </li>
          </Link>
        </ul>
      </nav>
    </header>
  );
};

export default MenuHeader;
