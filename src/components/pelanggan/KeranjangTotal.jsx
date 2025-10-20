import React from "react";

export default function KeranjangTotal({ subtotal, discount, tax, total }) {
  return (
    <div className="mt-6">
      <div className="bg-[#edf6ff] rounded-xl p-4 space-y-2 shadow-md text-sm sm:text-base">
        {discount > 0 && (
          <div className="flex justify-between text-[#FF0000]">
            <span>Diskon</span>
            <span>- Rp {discount.toLocaleString("id-ID")}</span>
          </div>
        )}
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>Rp {subtotal.toLocaleString("id-ID")}</span>
        </div>
        <div className="flex justify-between">
          <span>Pajak (11%)</span>
          <span>Rp {tax.toLocaleString("id-ID")}</span>
        </div>
        <div className="border-t border-[#b9dcff] pt-2 flex justify-between font-bold text-[#118C4F]">
          <span>Total Pembayaran</span>
          <span>Rp {total.toLocaleString("id-ID")}</span>
        </div>
      </div>
    </div>
  );
}
