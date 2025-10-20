import React, { useState } from "react";
import {
  User,
  Mail,
  Lock,
  Phone,
  Building,
  Percent,
  Eye,
  EyeOff,
  Save,
} from "lucide-react";

// Helper component for the rounded profile preview
const ProfilePreview = ({ previewUrl }) => {
  // Jika tidak ada URL preview (belum ada file diupload), kembalikan null
  if (!previewUrl) {
    return null;
  }

  return (
    <div className="flex flex-col items-start mb-4">
      <div className="w-24 h-24 rounded-full overflow-hidden mb-2">
        <img
          src={previewUrl}
          alt="Profile Preview"
          // Menggunakan object-cover agar gambar mengisi area
          className="w-full h-full object-cover"
        />
      </div>
      {/* Mengembalikan tombol 'Change' yang ada di gambar referensi */}
      <button
        type="button"
        className="text-sm text-blue-600 hover:text-blue-800 font-medium"
      ></button>
    </div>
  );
};

// Helper component for the company logo preview
const LogoPreview = ({ previewUrl }) => {
  // Jika tidak ada URL preview (belum ada file diupload), kembalikan null
  if (!previewUrl) {
    return null;
  }

  return (
    <div className="flex flex-col items-start mb-4">
      <div className="w-32 h-24 border flex items-center justify-center overflow-hidden mb-2">
        <img
          src={previewUrl}
          alt="Logo Preview"
          // Menggunakan object-contain agar logo terlihat utuh
          className="w-full h-full object-contain"
        />
      </div>
      {/* Mengembalikan tombol 'Change' yang ada di gambar referensi */}
      <button
        type="button"
        className="text-sm bg-[#0F60FF] hover:bg-[#0D50DF] text-white font-medium"
      ></button>
    </div>
  );
};

const ContentPengaturan = () => {
  const [photoPreview, setPhotoPreview] = useState(null);
  const [logoPreview, setLogoPreview] = useState(null);
  const [showPassword, setShowPassword] = useState(false); // State untuk password

  // Handle file change for Photo
  const handlePhotoChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      // Membuat URL objek baru
      setPhotoPreview(URL.createObjectURL(file));
    } else {
      // Menghapus preview jika file dibatalkan/dihapus
      setPhotoPreview(null);
    }
  };

  // Handle file change for Logo
  const handleLogoChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      // Membuat URL objek baru
      setLogoPreview(URL.createObjectURL(file));
    } else {
      // Menghapus preview jika file dibatalkan/dihapus
      setLogoPreview(null);
    }
  };

  return (
    <section className="flex flex-col space-y-4 flex-1">
      <div className="pt-10 pb-10 pr-10 pl-10 bg-white rounded-b-lg flex-1">
        <div className="overflow-x-auto hide-scrollbar">
          <div className="flex flex-col md:flex-row gap-10 min-w-full">
            {/* Left side */}
            <div className="flex flex-col gap-6 flex-1">
              {/* Photo Upload with Preview */}
              <div>
                <label className="mb-2 block text-sm font-medium text-[#292929]">
                  Photo
                </label>
                {/* Preview Component: HANYA MUNCUL JIKA photoPreview ADA */}
                <ProfilePreview previewUrl={photoPreview} />
                <input
                  type="file"
                  onChange={handlePhotoChange}
                  className="w-full cursor-pointer text-sm rounded-md border border-[#bdbdbd] text-[#292929] outline-none transition file:mr-5 file:border-collapse file:cursor-pointer file:border-0 file:border-r file:border-solid file:border-[#e3e3e3] file:bg-[#f7f7f7] file:py-2 file:px-5 file:text-sm file:font-medium file:text-[#292929] file:hover:bg-[#edf6ff]"
                />
              </div>

              {/* Nama Pengguna */}
              <div>
                <label className="mb-2 block text-sm font-medium text-[#292929] dark:text-[#292929]">
                  Nama Pengguna
                </label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Masukkan Nama Pengguna"
                    // Tambahkan value="Admin" dan readOnly jika input ini hanya untuk menampilkan data
                    defaultValue="Admin"
                    className="w-full bg-transparent text-sm rounded-md border border-[#bdbdbd] py-2 pr-3 pl-12 text-[#292929] outline-none"
                  />
                  <span className="absolute top-[27px] left-4 -translate-y-1/2">
                    <User className="w-4 h-4 text-[#bdbdbd]" />
                  </span>
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="mb-2 block text-sm font-medium text-[#292929] dark:text-[#292929]">
                  Email
                </label>
                <div className="relative">
                  <input
                    type="email"
                    placeholder="Masukkan Alamat Email"
                    defaultValue="adminparaihotel@gmail.com"
                    className="w-full bg-transparent text-sm rounded-md border border-[#bdbdbd] py-2 pr-3 pl-12 text-[#292929] outline-none"
                  />
                  <span className="absolute top-[27px] left-4 -translate-y-1/2">
                    <Mail className="w-4 h-4 text-[#bdbdbd]" />
                  </span>
                </div>
              </div>

              {/* Password dengan toggle show/hide */}
              <div>
                <label className="mb-2 block text-sm font-medium text-[#292929] dark:text-[#292929]">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Masukkan Password Baru"
                    defaultValue="12345678"
                    className="w-full bg-transparent text-sm rounded-md border border-[#bdbdbd] py-2 pr-3 pl-12 text-[#292929] outline-none"
                  />
                  <span className="absolute top-[27px] left-4 -translate-y-1/2">
                    <Lock className="w-4 h-4 text-[#bdbdbd]" />
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute top-[26px] right-4 -translate-y-[9px] text-[#bdbdbd] hover:text-[#292929] p-1"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Nomer WhatsApp */}
              <div>
                <label className="mb-2 block text-sm font-medium text-[#292929] dark:text-[#292929]">
                  Nomer WhatsApp
                </label>
                <div className="relative">
                  <input
                    type="number"
                    placeholder="Masukkan Nomor WhatsApp Aktif"
                    defaultValue="087789453888"
                    className="w-full bg-transparent text-sm rounded-md border border-[#bdbdbd] py-2 pr-3 pl-12 text-[#292929] outline-none"
                  />
                  <span className="absolute top-[27px] left-4 -translate-y-1/2">
                    <Phone className="w-4 h-4 text-[#bdbdbd]" />
                  </span>
                </div>
              </div>
            </div>

            {/* Right side */}
            <div className="flex flex-col gap-6 flex-1">
              {/* Logo Perusahaan Upload with Preview */}
              <div>
                <label className="mb-2 block text-sm font-medium text-[#292929]">
                  Logo Perusahaan
                </label>
                {/* Preview Component: HANYA MUNCUL JIKA logoPreview ADA */}
                <LogoPreview previewUrl={logoPreview} />
                <input
                  type="file"
                  onChange={handleLogoChange}
                  className="w-full cursor-pointer text-sm rounded-md border border-[#bdbdbd] text-[#292929] outline-none transition file:mr-5 file:border-collapse file:cursor-pointer file:border-0 file:border-r file:border-solid file:border-[#e3e3e3] file:bg-[#f7f7f7] file:py-2 file:px-5 file:text-sm file:font-medium file:text-[#292929] file:hover:bg-[#edf6ff]"
                />
              </div>

              {/* Nama Perusahaan */}
              <div>
                <label className="mb-2 block text-sm font-medium text-[#292929] dark:text-[#292929]">
                  Nama Perusahaan
                </label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Masukkan Nama Usaha/Perusahaan"
                    defaultValue="Parai Beach Resort Telengria"
                    className="w-full bg-transparent text-sm rounded-md border border-[#bdbdbd] py-2 pr-3 pl-12 text-[#292929] outline-none"
                  />
                  <span className="absolute top-[27px] left-4 -translate-y-1/2">
                    <Building className="w-4 h-4 text-[#bdbdbd]" />
                  </span>
                </div>
              </div>

              {/* Alamat Perusahaan */}
              <div>
                <label className="mb-2 block text-sm font-medium text-[#292929]">
                  Alamat Perusahaan
                </label>
                <textarea
                  rows="4"
                  placeholder="Masukkan Alamat Lengkap"
                  defaultValue="Jl. WR. Supratman, Teleng, Sidoharjo, Kec. Pacitan, Kabupaten Pacitan, Jawa Timur 63514"
                  className="w-full bg-transparent text-sm rounded-md border border-[#bdbdbd] p-3 text-[#292929] outline-none"
                />
              </div>

              {/* Atur Pajak PPN % */}
              <div>
                <label className="mb-2 block text-sm font-medium text-[#292929] dark:text-[#292929]">
                  Atur Pajak PPN %
                </label>
                <div className="relative">
                  <input
                    type="number"
                    placeholder="Masukkan Besaran PPN (Angka Saja)"
                    defaultValue="11"
                    className="w-full bg-transparent text-sm rounded-md border border-[#bdbdbd] py-2 pr-3 pl-12 text-[#292929] outline-none"
                  />
                  <span className="absolute top-[27px] left-4 -translate-y-1/2">
                    <Percent className="w-4 h-4 text-[#bdbdbd]" />
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Tombol Simpan Perubahan */}
          <div className="mt-10">
            <button
              type="submit"
              className="flex items-center text-base justify-center gap-2 w-full max-w-full mx-auto py-3 bg-[#0F60FF] text-white font-semibold rounded-lg hover:bg-[#0D50DF] transition"
            >
              <Save className="w-6 h-6 text-white" />
              Simpan Perubahan
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContentPengaturan;
