import React from "react";
import RiwayatStatus from "../../components/pelanggan/RiwayatStatus"; // Pastikan path import benar
import RiwayatButton from "../../components/pelanggan/RiwayatButton";   // Pastikan path import benar

const RiwayatContent = ({ orders }) => {
  return (
    <main className="p-2 space-y-4">
      {/* Melakukan map pada data pesanan untuk ditampilkan */}
      {orders.map((order, index) => (
        <article
          key={index}
          className="bg-white rounded-xl p-3 shadow-sm md:max-w-2xl md:mx-auto lg:max-w-3xl"
        >
          <div className="flex justify-between items-start">
            <div>
              {/* ID Pesanan */}
              <h2 className="font-bold text-[#292929] text-base leading-tight">
                {order.id}
              </h2>
              {/* Tanggal dan Waktu Pesanan */}
              <p className="text-[#292929] text-xs mt-1">{order.date}</p>
            </div>
            {/* Komponen Status Pesanan */}
            <RiwayatStatus
              status={order.status}
              statusBg={order.statusBg}
              statusText={order.statusText}
            />
          </div>
          <div className="flex justify-between items-center mt-4">
            {/* Jumlah Pembayaran */}
            <p className="text-[#118C4F] font-bold text-xl">
              {order.amount}
            </p>
            {/* Komponen Tombol Detail */}
            <RiwayatButton />
          </div>
        </article>
      ))}
    </main>
  );
};

export default RiwayatContent;
