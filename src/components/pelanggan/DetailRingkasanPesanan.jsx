import React from 'react';

export default function DetailRingkasanPesanan() {
  return (
    <section
      aria-label="Ringkasan pesanan"
      className="bg-white rounded-xl shadow-md p-3 mb-7 w-full max-w-sm md:max-w-md lg:max-w-lg mx-auto"
    >
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-base font-semibold text-[#292929] m-0">#PARAI-20250527-005</h2>
        <button
          type="button"
          className="px-4 py-1.5 rounded-lg font-semibold text-[#0F60FF] text-sm md:text-base"
          style={{ backgroundColor: '#EDF6FF' }}
        >
          Pesanan Baru
        </button>
      </div>
      <dl className="grid grid-cols-2 gap-y-2 text-[#292929] text-sm mb-4">
        <dt className="font-normal">Tanggal &amp; Waktu</dt>
        <dd className="text-right font-normal">27 Mei 2025, 13:00</dd>

        <dt className="font-normal">Nama Pesanan</dt>
        <dd className="text-right font-normal">Fajar Satria Sebastian</dd>

        <dt className="font-normal">Nomer Meja/Kamar</dt>
        <dd className="text-right font-normal">Kamar 214</dd>
      </dl>
      <hr className="border-[##c8c8c8] mb-3" />
      <div className="flex justify-between items-center text-[#118C4F] font-semibold text-lg md:text-xl">
        <span>Total Pembayaran</span>
        <span>Rp 41,440</span>
      </div>
    </section>
  );
}