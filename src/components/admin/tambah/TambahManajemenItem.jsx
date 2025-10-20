import React, { useState } from "react";
import {
  ChevronLeft,
  DollarSign,
  Image as ImageIcon,
  Save,
  Tag,
  UtensilsCrossed,
  X,
} from "lucide-react";
import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";

const TambahManajemenItem = ({ setActivePage }) => {
  const [imagePreviewUrl, setImagePreviewUrl] = useState(null);
  const statusOptions = [
    "Makanan",
    "Minuman",
    "Light Meal",
    "Caffino",
    "Patisserie",
    "Snack",
  ];

  const [formData, setFormData] = useState({
    NamaItem: "",
    Deskripsi: "",
    Harga: "",
    Kategori: "",
    Diskon: "",
    // Saat file dipilih/drop, properti 'gambar' akan diganti dengan objek File.
    // Di sini diinisialisasi sebagai null untuk penanganan kondisional yang lebih mudah
    Gambar: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "Gambar" && files) {
      const file = files[0];
      setFormData({ ...formData, Gambar: file });

      if (imagePreviewUrl) {
        URL.revokeObjectURL(imagePreviewUrl);
      }
      setImagePreviewUrl(URL.createObjectURL(file));
    } else if (name === "Kategori") {
      setFormData({ ...formData, Kategori: value });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const files = e.dataTransfer.files;

    if (files && files.length > 0) {
      handleChange({
        target: {
          name: "Gambar",
          files: files,
        },
      });
    }
  };

  const handleRemoveImage = () => {
    setFormData({ ...formData, Gambar: null });

    if (imagePreviewUrl) {
      URL.revokeObjectURL(imagePreviewUrl);
      setImagePreviewUrl(null);
    }

    const fileInput = document.getElementById("Gambar");
    if (fileInput) fileInput.value = "";
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Data Item Baru:", formData);
    // Logika untuk menyimpan data ke backend
    // setActivePage("item");
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="bg-[#EDEDED] rounded-t-lg overflow-hidden shadow-md p-3 min-w-full">
        <button
          onClick={() => setActivePage("item")}
          className="text-[#292929] font-semibold flex items-center gap-2 text-base"
          type="button"
        >
          <ChevronLeft size={30} />
          Tambah Manajemen Item
        </button>
      </div>

      <div className="pt-4 pl-6 pr-6 pb-4 bg-white rounded-b-lg">
        <div className="flex flex-col md:flex-row gap-8 min-w-full">
        {/* Left side */}
          <div className="flex-1 flex flex-col gap-6 min-w-0">
            {/* Nama Item */}
            <div>
              <label
                htmlFor="NamaItem"
                className="mb-2 block text-sm font-medium text-[#292929]"
              >
                Nama Item
              </label>
              <div className="relative">
                <input
                  id="NamaItem"
                  name="NamaItem"
                  type="text"
                  placeholder="Masukkan Nama Item"
                  value={formData.NamaItem}
                  onChange={handleChange}
                  className="w-full bg-white text-sm rounded-md border border-[#DCDCDC] py-2 pr-3 pl-12 text-[#292929] placeholder-[#C8C8C8] focus:outline-none focus:ring-1 focus:ring-[#0F60FF]"
                  required
                />
                <span className="absolute top-[27px] left-4 -translate-y-1/2">
                  <UtensilsCrossed className="w-4 h-4 text-[#989898]" />
                </span>
              </div>
            </div>

            {/* Harga */}
            <div>
              <label
                htmlFor="Harga"
                className="mb-2 block text-sm font-medium text-[#292929]"
              >
                Harga
              </label>
              <div className="relative">
                <input
                  id="Harga"
                  name="Harga"
                  type="text"
                  placeholder="Masukkan Harga Jual"
                  value={formData.Harga}
                  onChange={handleChange}
                  className="w-full bg-white text-sm rounded-md border border-[#DCDCDC] py-2 pr-3 pl-12 text-[#292929] placeholder-[#C8C8C8] focus:outline-none focus:ring-1 focus:ring-[#0F60FF]"
                  required
                />
                <span className="absolute top-[27px] left-4 -translate-y-1/2">
                  <DollarSign className="w-4 h-4 text-[#989898]" />
                </span>
              </div>
            </div>

            {/* Diskon */}
            <div>
              <label
                htmlFor="Diskon"
                className="mb-2 block text-sm font-medium text-[#292929]"
              >
                Diskon
              </label>
              <div className="relative">
                <input
                  id="Diskon"
                  name="Diskon"
                  type="text"
                  placeholder="Masukkan Diskon"
                  value={formData.Diskon}
                  onChange={handleChange}
                  className="w-full bg-white text-sm rounded-md border border-[#DCDCDC] py-2 pr-3 pl-12 text-[#292929] placeholder-[#C8C8C8] focus:outline-none focus:ring-1 focus:ring-[#0F60FF]"
                />
                <span className="absolute top-[27px] left-4 -translate-y-1/2">
                  <Tag className="w-4 h-4 text-[#989898]" />
                </span>
              </div>
            </div>
          </div>

          {/* Right side: Deskripsi Singkat, Kategori */}
          <div className="flex-1 flex flex-col gap-6 min-w-0">
            {/* Deskripsi Singkat */}
            <div>
              <label
                htmlFor="Deskripsi"
                className="mb-2 block text-sm font-medium text-[#292929]"
              >
                Deskripsi Singkat
              </label>
              <textarea
                id="Deskripsi"
                name="Deskripsi"
                rows="5"
                placeholder="Masukkan Deskripsi Item"
                value={formData.Deskripsi}
                onChange={handleChange}
                className="w-full bg-white text-sm rounded-md border border-[#DCDCDC] py-2 pr-3 pl-4 text-[#292929] placeholder-[#C8C8C8] focus:outline-none focus:ring-1 focus:ring-[#0F60FF]"
              />
            </div>

            {/* Dropdown Kategori Section */}
            <div>
              <label className="mb-2 block text-sm font-medium text-[#292929]">
                Kategori
              </label>
              <Menu as="div" className="relative inline-block w-full">
                <MenuButton
                  className={`inline-flex w-full justify-between items-center rounded-md bg-white py-2 pr-3 pl-4 text-sm shadow-sm ring-1 ring-inset ring-[#DCDCDC] hover:bg-[#F8F8F8] 
                  ${formData.Kategori ? "text-[#292929]" : "text-[#C8C8C8]"}`}
                >
                  {formData.Kategori || "Silahkan Pilih Kategori"}
                  <i className="fas fa-chevron-down text-lg"></i>
                </MenuButton>
                <MenuItems
                  transition
                  className="absolute left-0 z-10 mt-1 w-full origin-top-right rounded-md bg-white drop-shadow-lg ring-1 ring-[#DCDCDC] ring-opacity-5 transition focus:outline-none data-[closed]:scale-95 data-[closed]:transform data-[closed]:opacity-0 data-[enter]:duration-100 data-[leave]:duration-75 data-[enter]:ease-out data-[leave]:ease-in"
                >
                  <div className="py-1">
                    {statusOptions.map((status) => (
                      <MenuItem key={status}>
                        {({ focus }) => (
                          <button
                            type="button"
                            onClick={() => {
                              setFormData({ ...formData, Kategori: status });
                            }}
                            className={`${
                              focus
                                ? "bg-[#EDF6FF] text-[#0F60FF]"
                                : "text-[#292929]"
                            } group flex w-full items-center px-4 py-2 text-sm`}
                          >
                            {status}
                          </button>
                        )}
                      </MenuItem>
                    ))}
                  </div>
                </MenuItems>
              </Menu>
            </div>
          </div>
        </div>

        {/* Gambar */}
        <div className="pt-6">
          <label
            htmlFor="Gambar"
            className="mb-2 block text-sm font-medium text-[#292929]"
          >
            Gambar
          </label>
          <div
            className={`relative flex items-center justify-center w-full h-48 bg-white border-2 border-dashed rounded-lg cursor-pointer transition-colors ${
              imagePreviewUrl
                ? "border-[#DCDCDC]"
                : "border-[#DCDCDC] hover:border-[#0F60FF]"
            }`}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
          >
            <input
              id="Gambar"
              name="Gambar"
              type="file"
              onChange={handleChange}
              className="hidden"
              accept=".png, .jpg, .jpeg, .svg"
            />
            {imagePreviewUrl ? (
              <>
                <img
                  src={imagePreviewUrl}
                  alt="Preview"
                  className="max-h-full max-w-full p-2 object-contain"
                />
                <button
                  type="button"
                  onClick={handleRemoveImage}
                  className="absolute top-2 right-2 w-8 h-8 flex items-center justify-center bg-gray-600 bg-opacity-70 text-white rounded-full hover:bg-red-600 transition-colors z-10"
                  aria-label="Hapus Gambar"
                >
                  <X size={16} />
                </button>
                <label
                  htmlFor="Gambar"
                  className="absolute inset-0 cursor-pointer"
                  title="Klik untuk Ganti File"
                />
              </>
            ) : (
              <label
                htmlFor="Gambar"
                className="text-center p-4 cursor-pointer"
              >
                <>
                  <div className="flex items-center justify-center w-13 h-13 rounded-full bg-white border border-[#DCDCDC] mx-auto">
                    <ImageIcon className="w-6 h-6 text-[#DCDCDC]" />
                  </div>
                  <p className="mt-2 text-sm text-[#292929] font-medium">
                    Drop your image here
                  </p>
                  <p className="mt-1 text-xs text-[#989898]">
                    PNG, JPG, SVG up to 10MB
                  </p>
                </>
              </label>
            )}
          </div>
          {formData.Gambar && (
            <p className="mt-1 text-xs text-[#989898]">
              File saat ini: {formData.Gambar.name} (
              {(formData.Gambar.size / 1024).toFixed(1)} KB ) -{" "}
              {formData.Gambar.name.split(".").pop().toUpperCase()}
            </p>
          )}
        </div>

        {/* Tombol Simpan */}
        <div className="pt-3">
          <button
            type="submit"
            className="w-full bg-[#0F60FF] text-white text-base font-semibold px-4 py-2 rounded-lg flex items-center justify-center gap-2 transition-all transform hover:bg-[#0a4aeb]"
          >
            <Save size={20} /> Simpan
          </button>
        </div>
      </div>
    </form>
  );
};

export default TambahManajemenItem;