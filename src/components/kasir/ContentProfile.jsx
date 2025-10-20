import React from "react";
import { User, Mail, Lock, Eye, EyeOff, Save } from "lucide-react";

// Helper component untuk menampilkan preview foto, dipindahkan ke sini karena terkait erat dengan form
const ProfilePreview = ({ previewUrl }) => {
    // Tampilkan preview HANYA JIKA ada file yang diupload
    if (!previewUrl) {
        return null;
    }

    return (
        <div className="flex flex-col items-start mb-4">
            <div className="w-24 h-24 border rounded-full overflow-hidden mb-2">
                <img
                    src={previewUrl}
                    alt="Profile Preview"
                    className="w-full h-full object-cover"
                />
            </div>
        </div>
    );
};

// Komponen utama yang berisi konten form profile
const ContentProfile = ({
    photoPreview,
    handlePhotoChange,
    showPasswordLama,
    setShowPasswordLama,
    showPasswordBaru,
    setShowPasswordBaru,
    showPasswordKonfirmasi,
    setShowPasswordKonfirmasi,
}) => {
    // Fungsi untuk render ikon mata (Eye/EyeOff) dan tombolnya
    const renderPasswordToggle = (showState, toggleFunction) => (
        <button
            type="button"
            onClick={() => toggleFunction(!showState)}
            className="absolute top-[27px] right-4 -translate-y-[9px] p-1"
        >
            {showState ? (
                <EyeOff className="w-4 h-4 text-[#bdbdbd] hover:text-[#969696]" />
            ) : (
                <Eye className="w-4 h-4 text-[#bdbdbd] hover:text-[#96996]" />
            )}
        </button>
    );

    return (
        <section className="flex flex-col space-y-4 flex-1">
            <div className="pt-10 pb-10 pr-10 pl-10 bg-white rounded-b-lg flex-1">
                <div className="overflow-x-auto hide-scrollbar">
                    <div className="flex flex-col md:flex-row gap-10 min-w-full">
                        {/* Left side: Data Akun */}
                        <div className="flex flex-col gap-6 flex-1">
                            <h2 className="text-lg font-semibold text-[#292929] mb-1 border-b pb-2">
                                Data Akun
                            </h2>
                            {/* Photo Upload with Preview */}
                            <div>
                                <label className="mb-2 block text-sm font-medium text-[#292929]">
                                    Photo Profil
                                </label>
                                <ProfilePreview previewUrl={photoPreview} />
                                <input
                                    type="file"
                                    onChange={handlePhotoChange}
                                    className="w-full cursor-pointer text-sm rounded-md border border-[#bdbdbd] text-[#292929] outline-none transition file:mr-5 file:border-collapse file:cursor-pointer file:border-0 file:border-r file:border-solid file:border-[#e3e3e3] file:bg-[#f7f7f7] file:py-2 file:px-5 file:text-sm file:font-medium file:text-[#292929] file:hover:bg-[#edf6ff]"
                                />
                            </div>

                            {/* Nama Pengguna */}
                            <div>
                                <label className="mb-2 block text-sm font-medium text-[#292929]">
                                    Nama Pengguna
                                </label>
                                <div className="relative">
                                    <input
                                        type="text"
                                        placeholder="Masukkan Nama Pengguna"
                                        defaultValue="Kasir"
                                        className="w-full bg-transparent text-sm rounded-md border border-[#bdbdbd] py-2 pr-3 pl-12 text-[#292929] outline-none"
                                    />
                                    <span className="absolute top-[27px] left-4 -translate-y-1/2">
                                        <User className="w-4 h-4 text-[#bdbdbd]" />
                                    </span>
                                </div>
                            </div>

                            {/* Email */}
                            <div>
                                <label className="mb-2 block text-sm font-medium text-[#292929]">
                                    Email
                                </label>
                                <div className="relative">
                                    <input
                                        type="email"
                                        placeholder="Masukkan Alamat Email"
                                        defaultValue="kasirparaihotel@gmail.com"
                                        className="w-full bg-transparent text-sm rounded-md border border-[#bdbdbd] py-2 pr-3 pl-12 text-[#292929] outline-none"
                                    />
                                    <span className="absolute top-[27px] left-4 -translate-y-1/2">
                                        <Mail className="w-4 h-4 text-[#bdbdbd]" />
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Right side: Ganti Password */}
                        <div className="flex flex-col gap-6 flex-1">
                            <h2 className="text-lg font-semibold text-[#292929] mb-1 border-b pb-2">
                                Ganti Password
                            </h2>

                            {/* Password Lama */}
                            <div>
                                <label className="mb-2 block text-sm font-medium text-[#292929]">
                                    Password Lama
                                </label>
                                <div className="relative">
                                    <input
                                        type={showPasswordLama ? "text" : "password"}
                                        placeholder="Masukkan Password Lama Anda"
                                        className="w-full bg-transparent text-sm rounded-md border border-[#bdbdbd] py-2 pr-3 pl-12 text-[#292929] outline-none"
                                    />
                                    <span className="absolute top-[27px] left-4 -translate-y-1/2">
                                        <Lock className="w-4 h-4 text-[#bdbdbd]" />
                                    </span>
                                    {renderPasswordToggle(showPasswordLama, setShowPasswordLama)}
                                </div>
                            </div>

                            {/* Password Baru */}
                            <div>
                                <label className="mb-2 block text-sm font-medium text-[#292929]">
                                    Password Baru
                                </label>
                                <div className="relative">
                                    <input
                                        type={showPasswordBaru ? "text" : "password"}
                                        placeholder="Masukkan Password Baru"
                                        className="w-full bg-transparent text-sm rounded-md border border-[#bdbdbd] py-2 pr-3 pl-12 text-[#292929] outline-none"
                                    />
                                    <span className="absolute top-[27px] left-4 -translate-y-1/2">
                                        <Lock className="w-4 h-4 text-[#bdbdbd]" />
                                    </span>
                                    {renderPasswordToggle(showPasswordBaru, setShowPasswordBaru)}
                                </div>
                            </div>

                            {/* Konfirmasi Password Baru */}
                            <div>
                                <label className="mb-2 block text-sm font-medium text-[#292929]">
                                    Konfirmasi Password Baru
                                </label>
                                <div className="relative">
                                    <input
                                        type={showPasswordKonfirmasi ? "text" : "password"}
                                        placeholder="Ulangi Password Baru"
                                        className="w-full bg-transparent text-sm rounded-md border border-[#bdbdbd] py-2 pr-3 pl-12 text-[#292929] outline-none"
                                    />
                                    <span className="absolute top-[27px] left-4 -translate-y-1/2">
                                        <Lock className="w-4 h-4 text-[#bdbdbd]" />
                                    </span>
                                    {renderPasswordToggle(showPasswordKonfirmasi, setShowPasswordKonfirmasi)}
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
                            <Save className="w-6 h-6 text-[#ffffff]" />
                            Simpan Perubahan
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContentProfile;
