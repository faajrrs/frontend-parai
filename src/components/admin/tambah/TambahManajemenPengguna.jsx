import React, { useState } from "react";
import {
  ChevronLeft,
  Image as ImageIcon,
  Mail,
  Save,
  User,
  X,
  Lock,
  Eye,
  EyeOff,
} from "lucide-react";

const TambahManajemenPengguna = ({ setActivePage }) => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const renderPasswordToggle = (showState, toggleFunction) => (
    <button
      type="button"
      onClick={() => toggleFunction(!showState)}
      className="absolute top-[31px] right-4 -translate-y-1/2 p-1"
    >
      {showState ? (
        <EyeOff className="w-4 h-4 text-[#989898] hover:text-[#292929]" />
      ) : (
        <Eye className="w-4 h-4 text-[#989898] hover:text-[#292929]" />
      )}
    </button>
  );

  const [imagePreviewUrl, setImagePreviewUrl] = useState(null);
  const [formData, setFormData] = useState({
    NamaPengguna: "",
    Email: "",
    Password: "",
    // Saat file dipilih/drop, properti 'photo' akan diganti dengan objek File.
    // Di sini diinisialisasi sebagai null untuk penanganan kondisional yang lebih mudah
    Photo: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "Photo" && files) {
      const file = files[0];
      setFormData({ ...formData, Photo: file });

      if (imagePreviewUrl) {
        URL.revokeObjectURL(imagePreviewUrl);
      }
      setImagePreviewUrl(URL.createObjectURL(file));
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
          name: "Photo",
          files: files,
        },
      });
    }
  };

  const handleRemoveImage = () => {
    setFormData({ ...formData, Photo: null });

    if (imagePreviewUrl) {
      URL.revokeObjectURL(imagePreviewUrl);
      setImagePreviewUrl(null);
    }

    const fileInput = document.getElementById("Photo");
    if (fileInput) fileInput.value = "";
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Data Pengguna Baru:", formData);
    // Logika untuk menyimpan data ke backend
    setActivePage("pengguna");
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="bg-[#EDEDED] rounded-t-lg overflow-hidden shadow-md p-3 min-w-full">
        <button
          onClick={() => setActivePage("Pengguna")}
          className="text-[#292929] font-semibold flex items-center gap-2 text-base"
          type="button"
        >
          <ChevronLeft size={30} />
          Tambah Manajemen Pengguna
        </button>
      </div>

      <div className="pt-4 pl-6 pr-6 pb-4 bg-white rounded-b-lg">
        <div className="flex flex-col md:flex-row gap-8 min-w-full">
          {/* Left side */}
          <div className="flex-1 flex flex-col gap-6 min-w-0">
            {/* Nama Pengguna */}
            <div>
              <label
                htmlFor="NamaPengguna"
                className="mb-2 block text-sm font-medium text-[#292929]"
              >
                Nama Pengguna
              </label>
              <div className="relative">
                <input
                  id="NamaPengguna"
                  name="NamaPengguna"
                  type="text"
                  placeholder="Masukkan Nama Anda"
                  value={formData.NamaPengguna}
                  onChange={handleChange}
                  className="w-full bg-white text-sm rounded-md border border-[#DCDCDC] py-2 pr-3 pl-12 text-[#292929] placeholder-[#C8C8C8] focus:outline-none focus:ring-1 focus:ring-[#0F60FF]"
                  required
                />
                <span className="absolute top-[27px] left-4 -translate-y-1/2">
                  <User className="w-4 h-4 text-[#989898]" />
                </span>
              </div>
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="Email"
                className="mb-2 block text-sm font-medium text-[#292929]"
              >
                Email
              </label>
              <div className="relative">
                <input
                  id="Email"
                  name="Email"
                  type="email"
                  placeholder="Masukkan Email Anda"
                  value={formData.Email}
                  onChange={handleChange}
                  className="w-full bg-white text-sm rounded-md border border-[#DCDCDC] py-2 pr-3 pl-12 text-[#292929] placeholder-[#C8C8C8] focus:outline-none focus:ring-1 focus:ring-[#0F60FF]"
                  required
                />
                <span className="absolute top-[27px] left-4 -translate-y-1/2">
                  <Mail className="w-4 h-4 text-[#989898]" />
                </span>
              </div>
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="Password"
                className="mb-2 block text-sm font-medium text-[#292929]"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="Password"
                  name="Password"
                  type={isPasswordVisible ? "text" : "password"}
                  placeholder="Masukkan Password Anda"
                  value={formData.Password}
                  onChange={handleChange}
                  className="w-full bg-white text-sm rounded-md border border-[#DCDCDC] py-2 pr-12 pl-12 text-[#292929] placeholder-[#C8C8C8] focus:outline-none focus:ring-1 focus:ring-[#0F60FF]"
                  required
                />
                <span className="absolute top-[27px] left-4 -translate-y-1/2">
                  <Lock className="w-4 h-4 text-[#989898]" />
                </span>
                {renderPasswordToggle(isPasswordVisible, setIsPasswordVisible)}
              </div>
            </div>
          </div>

          {/* Right side */}
          <div className="flex-1 flex flex-col gap-6 min-w-0">
            {/* Photo */}
            <div>
              <label
                htmlFor="Photo"
                className="mb-2 block text-sm font-medium text-[#292929]"
              >
                Photo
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
                  id="Photo"
                  name="Photo"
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
                      aria-label="Hapus Photo"
                    >
                      <X size={16} />
                    </button>
                    <label
                      htmlFor="Photo"
                      className="absolute inset-0 cursor-pointer"
                      title="Klik untuk Ganti File"
                    />
                  </>
                ) : (
                  <label
                    htmlFor="Photo"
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
              {formData.Photo && (
                <p className="mt-1 text-xs text-[#989898]">
                  File saat ini: {formData.Photo.name} (
                  {(formData.Photo.size / 1024).toFixed(1)} KB ) -{" "}
                  {formData.Photo.name.split(".").pop().toUpperCase()}
                </p>
              )}
            </div>
          </div>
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

export default TambahManajemenPengguna;
