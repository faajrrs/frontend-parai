import React from "react";
import Parai from "../../assets/img/parai.png";
import Logo from "../../assets/img/logo.png";
import { Link } from "react-router-dom";

const Beranda = () => (
  <div className="relative w-full min-h-screen max-w-[834px] mx-auto text-center text-white">
    {/* Background */}
    <img
      src={Parai}
      alt="Background"
      className="absolute inset-0 w-full h-full object-cover brightness-50 -z-10"
      loading="lazy"
    />

    {/* Konten atas */}
    <div className="relative pt-20 px-4 sm:px-6">
      <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-10xl font-bold mb-2">
        Sea View Restaurant
      </h1>
      <p className="mt-2 sm:mt-4 md:mt-5 text-base sm:text-lg md:text-xl lg:text-2xl font-semibold mb-4 max-w-md mx-auto">
        Destinasi Rasa Keluarga, Kelezatan Bahari Mendunia
      </p>
      <img
        src={Logo}
        alt="Parai Beach Resorts Telengria logo"
        className="mx-auto w-32 sm:w-35 md:w-60 lg:w-48 mt-9 sm:mt-12 md:mt-12"
        loading="lazy"
      />
    </div>

    {/* Tombol absolut */}
    <Link
      to="/menu"
      role="button"
      className="
        absolute inset-x-0
        bottom-14           /* di atas 5rem dari bottom default */
        sm:bottom-13        /* sedikit lebih ke atas di layar ≥640px */
        md:bottom-20        /* layar ≥768px */
        lg:bottom-12        /* layar ≥1024px */
        mx-auto
        bg-[#0F60FF] hover:bg-[#0D50DF]
        text-white no-underline rounded-full
        w-64 sm:w-72 md:w-80 lg:w-96
        h-14 sm:h-16 md:h-20 lg:h-24
        inline-flex items-center justify-center
        text-lg sm:text-xl md:text-2xl lg:text-3xl
        font-semibold
        focus:outline-none focus:ring-2
        transform transition-transform hover:scale-105
        z-10
      "
    >
      Pesan Sekarang
    </Link>
  </div>
);

export default Beranda;
