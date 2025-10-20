import React, { useState } from "react";
import { ChevronLeft, Eye, Mail, Lock, Image as ImageIcon, User } from "lucide-react";

const ImageDetail = ({ imagePath, imageName }) => {
  // Jalur gambar asli (asumsi Anda memiliki gambar di path ini di proyek Anda,
  // jika tidak, gunakan URL yang valid atau import gambar tersebut)
  const imageUrl = imagePath;

  return (
    <div className="flex items-center justify-center w-full h-auto min-h-48 bg-transparent border-1 border-dashed border-[#dddddd] rounded-lg p-6">
      {imagePath && imageUrl ? (
        // Saya gunakan div untuk meniru tampilan yang lebih rapi seperti di screenshot
        <div className="max-w-full max-h-[250px] overflow-hidden rounded-md shadow-md">
          <img
            src={imageUrl}
            alt={imageName || "Gambar Item"}
            className="object-cover w-full h-full max-w-100 max-h-40"
          />
        </div>
      ) : (
        // TAMPILKAN PLACEHOLDER jika tidak ada path gambar
        <div className="text-center p-4">
          <ImageIcon className="w-10 h-10 mx-auto text-[#989898]" />
          <p className="mt-2 text-sm text-[#989898]">
            Tidak ada gambar yang diunggah
          </p>
        </div>
      )}
    </div>
  );
};

const DetailManajemenPengguna = ({ setActivePage }) => {
  const [showPassword, setShowPassword] = useState(false); 
  // Data dummy untuk simulasi detail item
  const itemData = {
    namaItem: "avatar-1",
    // DATA GAMBAR DUMMY DENGAN PATH ASLI
    photo: {
      // Catatan: Jika Anda menggunakan project lokal, pastikan path ini benar
      // atau menggunakan 'import' jika di Create React App/Next.js
      path: "/imgmenu/avatar-1.png",
      name: "avatar-1",
      size: "1.36MB",
      mime: "PNG",
    },
  };

  return (
    <div>
      <div className="bg-[#EDEDED] rounded-t-lg overflow-hidden shadow-md p-3 min-w-full">
        <button
          onClick={() => setActivePage("pengguna")}
          className="text-[#292929] font-semibold flex items-center gap-2 text-base"
        >
          <ChevronLeft size={30} />
          Detail Manajemen Pengguna
        </button>
      </div>

      <div className="pt-4 pl-6 pr-6 pb-4 bg-white rounded-b-lg">
        <div className="overflow-x-auto hide-scrollbar">
          <div className="flex flex-col md:flex-row gap-8 min-w-full">
            {/* Left side */}
            <div className="flex-1 flex flex-col gap-6 min-w-0">
              {/* Nama Pengguna */}
              <div>
                <label
                  htmlFor="nama-pengguna"
                  className="mb-2 block text-sm font-medium text-[#292929]"
                >
                  Nama Pengguna
                </label>
                <div className="relative">
                  <input
                    id="nama-pengguna"
                    type="text"
                    readOnly
                    value="Kasir-1"
                    className="w-full bg-[#f8f8f8] text-sm rounded-md border border-[#f8f8f8] py-2 pr-3 pl-12 text-[#292929] cursor-not-allowed border-none focus:outline-none"
                  />
                  <span className="absolute top-[27px] left-4 -translate-y-1/2">
                    <User className="w-4 h-4 text-[#989898]" />
                  </span>
                </div>
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-[#292929]"
                >
                  Email
                </label>
                <div className="relative">
                  <input
                    id="email"
                    type="email"
                    readOnly
                    value="kasir-1@gmail.com"
                    className="w-full bg-[#f8f8f8] text-sm rounded-md border border-[#f8f8f8] py-2 pr-3 pl-12 text-[#292929] cursor-not-allowed border-none focus:outline-none"
                  />
                  <span className="absolute top-[27px] left-4 -translate-y-1/2">
                    <Mail className="w-4 h-4 text-[#989898]" />
                  </span>
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="mb-2 block text-sm font-medium text-[#292929] dark:text-[#292929]">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    defaultValue="12345678"
                    className="w-full bg-[#f8f8f8] text-sm rounded-md border border-[#bdbdbd] py-2 pr-3 pl-12 text-[#292929] outline-none"
                  />
                  <span className="absolute top-[27px] left-4 -translate-y-1/2">
                    <Lock className="w-4 h-4 text-[#bdbdbd]" />
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute top-[27px] right-4 -translate-y-[9px] text-[#bdbdbd] hover:text-[#292929] p-1"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Right side */}
            <div className="flex-1 flex flex-col gap-6 min-w-0">
              {/* Photo */}
              <div>
                <label
                  htmlFor="photo"
                  className="mb-2 block text-sm font-medium text-[#292929]"
                >
                  Photo
                </label>
                {/* Menggunakan ImageDetail yang baru */}
                <ImageDetail
                  imagePath={itemData.photo.path}
                  imageName={itemData.photo.name}
                />
                <p className="mt-1 text-xs text-[#989898]">
                  File saat ini: {itemData.photo.name} ( {itemData.photo.size} ) -{" "}
                  {itemData.photo.mime}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailManajemenPengguna;
