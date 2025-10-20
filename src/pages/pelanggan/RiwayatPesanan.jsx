import React from "react";
import RiwayatHeader from "../../components/pelanggan/RiwayatHeader"; // Pastikan path import benar
import RiwayatContent from "../../components/pelanggan/RiwayatContent"; // Pastikan path import benar

// Komponen Utama App
const RiwayatPesanan = () => {
  // Array data pesanan
  // Data ini bisa datang dari state, props, atau API call di aplikasi nyata
  const orders = [
    {
      id: "#PARAI-20250527-005",
      date: "27 Mei 2025, 13:00 WIB",
      status: "Pesanan Baru",
      amount: "Rp 41,440",
    },
    {
      id: "#PARAI-20250527-004",
      date: "27 Mei 2025, 11:55 WIB",
      status: "Sedang Disiapkan",
      amount: "Rp 38,440",
    },
    {
      id: "#PARAI-20250527-003",
      date: "27 Mei 2025, 11:45 WIB",
      status: "Dalam Pengantaran",
      amount: "Rp 3,440",
    },
    {
      id: "#PARAI-20250527-002",
      date: "27 Mei 2025, 10:30 WIB",
      status: "Selesai",
      amount: "Rp 15,440",
    },
    {
      id: "#PARAI-20250527-001",
      date: "27 Mei 2025, 09:25 WIB",
      status: "Dibatalkan",
      amount: "Rp 11,440",
    },
    {
      id: "#PARAI-20250527-001",
      date: "27 Mei 2025, 08:00 WIB",
      status: "Selesai",
      amount: "Rp 18,440",
    },
  ];

  return (
    <div className="bg-[#F4F7FA] min-h-screen text-[#292929]">
      <RiwayatHeader />
      <RiwayatContent orders={orders} />
    </div>
  );
};

export default RiwayatPesanan;