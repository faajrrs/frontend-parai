import React from 'react';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShoppingCart } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom';

const MenuCartButton = () => (
  <Link
  to="/keranjangpesanan"
  role="button"
  aria-label="View Cart"
  className="
    fixed inset-x-0 bottom-14
    mx-auto
    sm:left-auto sm:right-6 sm:mx-0
    bg-[#0F60FF] hover:bg-[#0D50DF]
    text-white rounded-full px-6 py-3
    inline-flex items-center justify-center gap-2 shadow-lg z-50
    max-w-1/2 w-full sm:w-auto no-underline
    transform transition-transform hover:scale-105
  "
>
  <FontAwesomeIcon icon={faShoppingCart} className="text-lg" />
  <span className="font-semibold text-base">Lihat Keranjang</span>
</Link>

);

export default MenuCartButton;
