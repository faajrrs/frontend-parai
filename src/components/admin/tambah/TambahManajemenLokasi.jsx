import React, { useState } from "react";
import { LayoutGrid, MapPin, Save, X } from "lucide-react";

const TambahManajemenLokasi = ({ closeModal }) => {
  const [formData, setFormData] = useState({
    NamaLokasi: "",
    TipeLokasi: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Data Lokasi Baru:", formData);
    // Di sini Anda akan menambahkan logika untuk menyimpan data ke backend
    closeModal();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black bg-opacity-25">
      <div className="bg-white rounded-lg overflow-hidden shadow-2xl max-w-lg w-full m-7 mt-20 ">
      <form onSubmit={handleSubmit}>
        <div className="bg-[#EDEDED] overflow-hidden p-3 min-w-full flex justify-between items-center">
          <span className="text-[#292929] font-semibold text-base">
            Tambah Manajemen Lokasi
          </span>
          <button onClick={closeModal} aria-label="Tutup Modal">
            <X size={24} className="text-[#292929] hover:text-[#F44336] transition-all duration-300 ease-in-out transform hover:scale-105" />
          </button>
        </div>

        {/* Form Content */}
        <div className="pt-4 pl-6 pr-6 pb-4">
          <div className="flex flex-col gap-6">
            {/* Nama Lokasi */}
            <div>
              <label
                htmlFor="NamaLokasi"
                className="mb-2 block text-sm font-medium text-[#292929]"
              >
                Nama Lokasi
              </label>
              <div className="relative">
                <input
                    id="NamaLokasi"
                    name="NamaLokasi"
                    type="text"
                    placeholder="Masukkan Nama Lokasi"
                    value={formData.NamaLokasi}
                    onChange={handleChange}
                    className="w-full bg-white border border-[#DCDCDC] text-sm rounded-md py-2 pl-10 pr-3 text-[#292929] placeholder-[#C8C8C8] focus:outline-none focus:ring-1 focus:ring-[#0F60FF]"
                    required
                  />
                <span className="absolute top-[27px] left-3 -translate-y-1/2">
                  <MapPin className="w-4 h-4 text-[#989898]" />
                </span>
              </div>
            </div>

            {/* Tipe Lokasi */}
            <div>
              <label
                htmlFor="TipeLokasi"
                className="mb-2 block text-sm font-medium text-[#292929]"
              >
                Tipe Lokasi
              </label>
              <div className="relative">
                <input
                    id="TipeLokasi"
                    name="TipeLokasi"
                    type="text"
                    placeholder="Masukkan Tipe Lokasi"
                    value={formData.TipeLokasi}
                    onChange={handleChange}
                    className="w-full bg-white border border-[#DCDCDC] text-sm rounded-md py-2 pl-10 pr-3 text-[#292929] placeholder-[#C8C8C8] focus:outline-none focus:ring-1 focus:ring-[#0F60FF]"
                    required
                  />
                <span className="absolute top-[27px] left-3 -translate-y-1/2">
                  <LayoutGrid className="w-4 h-4 text-[#989898]" />
                </span>
              </div>
            </div>

            {/* Button Simpan */}
            <div className="flex flex-row-reverse pb-2">
              <button className="flex items-center gap-2 bg-[#0F60FF] hover:bg-[#0D50DF] text-white font-semibold text-sm px-4 py-2.5 rounded-lg transition-all duration-300 ease-in-out transform hover:scale-105">
                <Save size={18} /> Simpan
              </button>
            </div>
          </div>
        </div>
        </form>
      </div>
    </div>
  );
};

export default TambahManajemenLokasi;