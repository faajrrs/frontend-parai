import React, { useState } from 'react';
import MenuHeader from '../../components/pelanggan/MenuHeader';
import MenuKategori from '../../components/pelanggan/MenuKategori';
import MenuContent from '../../components/pelanggan/MenuContent';
import MenuCartButton from '../../components/pelanggan/MenuCartButton';

// Data menu dengan kategori
const menuData = {
  Makanan: [
    {
      img: "imgmenu/sate ayam.jpg",
      title: "Sate Ayam",
      desc: "Sate ayam panggang disajikan dengan saus kacang melimpah",
      price: "Rp 30,000",
      originalPrice: null,
    },
    {
      img: "imgmenu/nasi goreng telur.jpg",
      title: "Nasi Goreng Telur",
      desc: "Nasi goreng lezat, telur mata sapi, sayuran segar, bumbu meresap",
      price: "Rp 15,000",
      originalPrice: "Rp 20,000",
    },
    {
      img: "imgmenu/nasi rames.jpg",
      title: "Nasi Rames",
      desc: "Nasi putih dengan aneka pilihan lauk pauk tradisional",
      price: "Rp 25,000",
      originalPrice: null,
    },
    {
      img: "imgmenu/tuna bakar.jpg",
      title: "Tuna Bakar",
      desc: "Daging ikan tuna, dibakar dengan saus pilihan",
      price: "Rp 30,000",
      originalPrice: null,
    },
    {
      img: "imgmenu/lontong opor ayam.jpg",
      title: "Lontong Opor Ayam",
      desc: "Hidangan lezat lontong, opor ayam, kuah kental, bumbu kaya",
      price: "Rp 25,000",
      originalPrice: "Rp 27,000",
    },
    {
      img: "imgmenu/nila bakar.jpg",
      title: "Nila Bakar",
      desc: "Ikan nila bakar, bumbu meresap, pedas manis, segar sayuran",
      price: "Rp 27,000",
      originalPrice: null,
    },
  ],
  Minuman: [
    {
      img: "imgmenu/teh.jpg",
      title: "Teh Manis",
      desc: "Minuman teh manis hangat atau dingin klasik yang menyegarkan",
      price: "Rp 3,000",
      originalPrice: "Rp 8,000",
    },
    {
      img: "imgmenu/jeruk.jpg",
      title: "Jeruk",
      desc: "Minuman sari jeruk segar yang kaya vitamin C",
      price: "Rp 8,000",
      originalPrice: null,
    },
    {
      img: "imgmenu/jasmine tea.jpg",
      title: "Jasmine Tea",
      desc: "Teh dengan aroma bunga melati yang lembut dan menyegarkan",
      price: "Rp 3,000",
      originalPrice: null,
    },
    {
      img: "imgmenu/matcha.jpg",
      title: "Matcha",
      desc: "Teh hijau bubuk Jepang dengan rasa unik dan kaya antioksidan",
      price: "Rp 10,000",
      originalPrice: "Rp 25,000",
    },
    {
      img: "imgmenu/thai tea.jpg",
      title: "Thai Tea",
      desc: "Teh khas Thailand dengan rasa manis, creamy, dan aroma rempah",
      price: "Rp 15,000",
      originalPrice: "Rp 20,000",
    },
  ],
  "Light Meal": [
    {
      img: "imgmenu/french fries.jpg",
      title: "French Fries",
      desc: "Kentang goreng disajikan dengan saus sambal dan saus tomat",
      price: "Rp 12,000",
      originalPrice: null,
    },
    {
      img: "imgmenu/pisang goreng.jpg",
      title: "Pisang Goreng",
      desc: "Pisang goreng disajikan dengan parutan keju dan gula aren",
      price: "Rp 12,000",
      originalPrice: null,
    },
    {
      img: "imgmenu/nugget daun kelor.jpg",
      title: "Nugget Daun Kelor",
      desc: "Nugget dengan campuran daun kelor disajikan dengan saus",
      price: "Rp 12,000",
      originalPrice: null,
    },
    {
      img: "imgmenu/singkong keju.jpg",
      title: "Singkong Keju",
      desc: "Singkong rebus goreng disajikan dengan parutan keju dan gula aren",
      price: "Rp 12,000",
      originalPrice: "Rp 13,000",
    },
    {
      img: "imgmenu/tahu tuna.jpg",
      title: "Tahu Tuna",
      desc: "Tahu isian bakso tuna digoreng disajikan dengan saus sambal dan saus tomat",
      price: "Rp 12,000",
      originalPrice: null,
    },
  ],
  Caffino: [
    {
      img: "imgmenu/espresso.jpg",
      title: "Espresso",
      desc: "Double shot, diekstraksi selama 30 detik hingga 60 ml",
      price: "Rp 10,000",
      originalPrice: null,
    },
    {
      img: "imgmenu/americano.jpg",
      title: "Americano",
      desc: "Espresso dengan air panas",
      price: "Rp 13,000",
      originalPrice: null,
    },
    {
      img: "imgmenu/cafe latte.jpg",
      title: "Cafe Latte",
      desc: "Espresso, susu yang dipanaskan, ditaburi busa susu ringan",
      price: "Rp 15,000",
      originalPrice: null,
    },
    {
      img: "imgmenu/machiatto.jpg",
      title: "Machiatto",
      desc: "30 ml espresso ditaburi busa susu",
      price: "Rp 15,000",
      originalPrice: "Rp 18,000",
    },
    {
      img: "imgmenu/con hielo.jpg",
      title: "Con Hielo",
      desc: "Gula, espresso, es batu, susu",
      price: "Rp 18,000",
      originalPrice: null,
    },
  ],
  Patisserie: [
    {
      img: "imgmenu/croissant.jpg",
      title: "Croissant",
      desc: "Pastry puff asli",
      price: "Rp 8,000",
      originalPrice: null,
    },
    {
      img: "imgmenu/pain au choco.jpg",
      title: "Pain Au Choco",
      desc: "Pastry gulung dengan isi cokelat di dalamnya",
      price: "Rp 12,000",
      originalPrice: "Rp 15,000",
    },
    {
      img: "imgmenu/cheese cake.jpg",
      title: "Cheese Cake",
      desc: "New York Cheese Cake",
      price: "Rp 25,000",
      originalPrice: null,
    },
    {
      img: "imgmenu/doughnut.jpg",
      title: "Doughnut",
      desc: "Doughnut dengan berbagai topping",
      price: "Rp 3,000",
      originalPrice: "Rp 5,000",
    },
  ],
  "Snack": [
    {
      img: "imgmenu/topokki.jpg",
      title: "Topokki",
      desc: "Kue beras Korea dengan saus pedas, telur, dan odeng",
      price: "Rp 15,000",
      originalPrice: "Rp 18,000",
    },
    {
      img: "imgmenu/siomay.jpg",
      title: "Siomay",
      desc: "Ayam dan Sayuran",
      price: "Rp 10,000",
      originalPrice: null,
    },
    {
      img: "imgmenu/lumpia ayam.jpg",
      title: "Lumpia Ayam",
      desc: "Lumpia kukus",
      price: "Rp 12,000",
      originalPrice: null,
    },
  ],
};

// Daftar semua kategori
const categories = Object.keys(menuData);

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  // Fungsi untuk mendapatkan semua item dari semua kategori
  const getAllItems = () => {
    return Object.values(menuData).flat();
  };

  // Filter item berdasarkan kategori dan pencarian HANYA PADA NAMA ITEM
  const filteredItems = () => {
    const allItems = activeCategory === null 
      ? getAllItems() 
      : menuData[activeCategory];
    
    return allItems.filter(item =>
      item.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Bagian atas: Header + Kategori tetap di posisi saat scroll */}
      <div className="sticky top-0 z-50 bg-white">
        <MenuHeader />
        <MenuKategori 
          categories={categories}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />
      </div>

      {/* Konten menu yang bisa discroll */}
      <div className="flex-1 overflow-y-auto bg-[#F4F7FA]">
        <MenuContent items={filteredItems()} />
      </div>

      {/* Tombol keranjang tetap berada di bawah */}
      <MenuCartButton />
    </div>
  );
};

export default Menu;