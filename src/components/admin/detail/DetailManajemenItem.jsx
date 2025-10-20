import React from "react";
import {
  ChevronLeft,
  DollarSign,
  Shapes,
  Tag,
  UtensilsCrossed,
  Image as ImageIcon,
} from "lucide-react";

const ImageDetail = ({ imagePath, imageName }) => {
  const imageUrl = imagePath;

  return (
    <div className="flex items-center justify-center w-full h-auto min-h-48 bg-transparent border-1 border-dashed border-[#dddddd] rounded-lg p-6">
      {imagePath && imageUrl ? (
        <div className="max-w-full max-h-[250px] overflow-hidden rounded-md shadow-md">
          <img
            src={imageUrl}
            alt={imageName || "Gambar Item"}
            className="object-cover w-full h-full max-w-100 max-h-40"
          />
        </div>
      ) : (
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

const DetailContentManajemenItem = ({ setActivePage }) => {
  const itemData = {
    namaitem: "Sate Ayam",
    harga: "Rp. 30.000",
    diskon: "0%",
    deskripsi: "Sate ayam panggang disajikan dengan saus kacang melimpah",
    kategori: "Makanan",
    gambar: {
      // Catatan: Jika Anda menggunakan project lokal, pastikan path ini benar
      // atau menggunakan 'import' jika di Create React App/Next.js
      path: "/imgmenu/sate ayam.jpg",
      name: "Sate Ayam",
      size: "64.7KB",
      mime: "JPG",
    },
  };

  return (
    <div>
      <div className="bg-[#EDEDED] rounded-t-lg overflow-hidden shadow-md p-3 min-w-full">
        <button
          onClick={() => setActivePage("item")}
          className="text-[#292929] font-semibold flex items-center gap-2 text-base"
        >
          <ChevronLeft size={30} />
          Detail Manajemen Item
        </button>
      </div>

      <div className="pt-4 pl-6 pr-6 pb-4 bg-white rounded-b-lg">
        <div className="overflow-x-auto hide-scrollbar">
          <div className="flex flex-col md:flex-row gap-8 min-w-full">
            {/* Left side */}
            <div className="flex-1 flex flex-col gap-6 min-w-0">
              {/* Nama Item */}
              <div>
                <label
                  htmlFor="namaitem"
                  className="mb-2 block text-sm font-medium text-[#292929]"
                >
                  Nama Item
                </label>
                <div className="relative">
                  <input
                    id="namaitem"
                    name="namaitem"
                    type="text"
                    readOnly
                    value={itemData.namaitem}
                    className="w-full bg-[#f8f8f8] text-sm rounded-md border border-[#f8f8f8] py-2 pr-3 pl-12 text-[#292929] cursor-not-allowed border-none focus:outline-none"
                  />
                  <span className="absolute top-[27px] left-4 -translate-y-1/2">
                    <UtensilsCrossed className="w-4 h-4 text-[#989898]" />
                  </span>
                </div>
              </div>

              {/* Harga */}
              <div>
                <label
                  htmlFor="harga"
                  className="mb-2 block text-sm font-medium text-[#292929]"
                >
                  Harga
                </label>
                <div className="relative">
                  <input
                    id="harga"
                    name="harga"
                    type="text"
                    readOnly
                    value={itemData.harga}
                    className="w-full bg-[#f8f8f8] text-sm rounded-md border border-[#f8f8f8] py-2 pr-3 pl-12 text-[#292929] cursor-not-allowed border-none focus:outline-none"
                  />
                  <span className="absolute top-[27px] left-4 -translate-y-1/2">
                    <DollarSign className="w-4 h-4 text-[#989898]" />
                  </span>
                </div>
              </div>

              {/* Diskon */}
              <div>
                <label
                  htmlFor="diskon"
                  className="mb-2 block text-sm font-medium text-[#292929]"
                >
                  Diskon
                </label>
                <div className="relative">
                  <input
                    id="diskon"
                    name="diskon"
                    type="text"
                    readOnly
                    value={itemData.diskon}
                    className="w-full bg-[#f8f8f8] text-sm rounded-md border border-[#f8f8f8] py-2 pr-3 pl-12 text-[#292929] cursor-not-allowed border-none focus:outline-none"
                  />
                  <span className="absolute top-[27px] left-4 -translate-y-1/2">
                    <Tag className="w-4 h-4 text-[#989898]" />
                  </span>
                </div>
              </div>
            </div>

            {/* Right side */}
            <div className="flex-1 flex flex-col gap-6 min-w-0">
              {/* Deskripsi Singkat */}
              <div>
                <label
                  htmlFor="deskripsi"
                  className="mb-2 block text-sm font-medium text-[#292929]"
                >
                  Deskripsi Singkat
                </label>
                <textarea
                  id="deskripsi"
                  name="deskripsi"
                  rows="5"
                  readOnly
                  value={itemData.deskripsi}
                  className="w-full bg-[#f8f8f8] text-sm rounded-md border border-[#f8f8f8] py-2 pr-3 pl-4 text-[#292929] cursor-not-allowed border-none focus:outline-none"
                />
              </div>

              {/* Kategori */}
              <div>
                <label
                  htmlFor="kategori"
                  className="mb-2 block text-sm font-medium text-[#292929]"
                >
                  Kategori
                </label>
                <div className="relative">
                  <input
                    id="kategori"
                    type="text"
                    readOnly
                    value={itemData.kategori}
                    className="w-full bg-[#f8f8f8] text-sm rounded-md border border-[#f8f8f8] py-2 pr-3 pl-12 text-[#292929] cursor-not-allowed border-none focus:outline-none"
                  />
                  <span className="absolute top-[27px] left-4 -translate-y-1/2">
                    <Shapes className="w-4 h-4 text-[#989898]" />
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Center Upload File */}
          <div className="pt-6">
            <label
              htmlFor="gambar"
              className="mb-2 block text-sm font-medium text-[#292929]"
            >
              Gambar
            </label>
            <ImageDetail
              imagePath={itemData.gambar.path}
              imageName={itemData.gambar.name}
            />
            <p className="mt-1 text-xs text-[#989898]">
              File saat ini: {itemData.gambar.name} ( {itemData.gambar.size} ) -{" "}
              {itemData.gambar.mime}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailContentManajemenItem;
