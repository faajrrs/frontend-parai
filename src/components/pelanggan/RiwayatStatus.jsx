import React from "react";

const RiwayatStatus = ({ status }) => {
  // Tentukan kelas warna berdasarkan status
  const getStatusClasses = () => {
    switch (status) {
      case "Pesanan Baru":
        return "bg-[#EDF6FF] text-[#0F60FF]";
      case "Sedang Disiapkan":
        return "bg-[#F4FAEB] text-[#8BC34A]";
      case "Dalam Pengantaran":
        return "bg-[#EEFAFF] text-[#2196F3]";
      case "Selesai":
        return "bg-[#F3FAF3] text-[#4CAF50]";
      case "Dibatalkan":
        return "bg-[#FEF3F2] text-[#F44336]";
      // default:
      //   return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <span
      className={`${getStatusClasses()} font-semibold rounded-lg px-3 py-1 text-sm select-none`}
    >
      {status}
    </span>
  );
};

export default RiwayatStatus;