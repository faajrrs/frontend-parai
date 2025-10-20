import React from "react";

export default function KeranjangFooter({ onSubmit }) {
  return (
    <footer className="fixed bottom-0 inset-x-0 bg-white p-3 border-t">
      <button
        onClick={onSubmit}
        className="w-full bg-[#0F60FF] text-white font-bold text-lg py-3 rounded-xl shadow-md"
      >
        Pesan Sekarang
      </button>
    </footer>
  );
}
