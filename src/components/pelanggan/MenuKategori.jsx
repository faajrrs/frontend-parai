import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch } from '@fortawesome/free-solid-svg-icons';

const MenuKategori = ({ 
  categories, 
  activeCategory, 
  onCategoryChange, 
  searchQuery, 
  onSearchChange 
}) => {
  return (
    <div>
      {/* Search Bar */}
      <div className="mb-4 mt-2 px-3">
        <label htmlFor="search" className="sr-only">
          Cari Menu
        </label>
        <div className="relative text-[#C8C8C8] group">
          <span className="absolute inset-y-0 left-3 flex items-center pl-1 group-focus-within:text-[#7c7c7c] transition-colors duration-300">
            <FontAwesomeIcon icon={faSearch} className="text-lg" />
          </span>
          <input
            type="search"
            id="search"
            placeholder="Cari Menu..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full rounded-full border border-[#C8C8C8] bg-white py-2 pl-10 pr-4 text-[#292929] placeholder-[#C8C8C8] focus:outline-none focus:ring-2 focus:ring-[#7c7c7c] focus:border-[#7c7c7c] transition-colors duration-300"
          />
        </div>
      </div>

      {/* Tabs */}
      <nav className="flex space-x-8 border-b px-3 mb-1 text-base font-normal overflow-x-auto no-scrollbar">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => {
              // Toggle: jika kategori yang sama diklik lagi, kembali ke semua menu
              if (activeCategory === category) {
                onCategoryChange(null);
              } else {
                onCategoryChange(category);
              }
              onSearchChange(''); // Reset pencarian saat ganti kategori
            }}
            className={`focus:outline-none flex-shrink-0 pb-1 transition-colors duration-300 ${
              activeCategory === category
                ? 'text-[#0F60FF] border-b-2 border-[#0F60FF]'
                : 'text-[#292929] hover:text-[#0F60FF] hover:border-b-2 hover:border-[#0F60FF]'
            }`}
          >
            {category}
          </button>
        ))}
      </nav>
    </div>
  );
};

export default MenuKategori;