import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCreditCard, faMoneyBillWave } from "@fortawesome/free-solid-svg-icons";

export default function KeranjangMetodePembayaran({ paymentMethod, setPaymentMethod }) {
  return (
    <div className="bg-white rounded-xl shadow-md p-4 mt-6">
      <h3 className="font-semibold text-[#292929] mb-4 text-base">Metode Pembayaran</h3>
      <fieldset className="space-y-4">
        {[
          { id: "digital", label: "Digital Payments", icon: faCreditCard, val: "digital" },
          { id: "tunai", label: "Tunai", icon: faMoneyBillWave, val: "tunai" },
        ].map(m => (
          <label key={m.id} htmlFor={m.id} className="flex justify-between items-center cursor-pointer">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-full border border-[#0F60FF] flex items-center justify-center text-[#0F60FF]">
                <FontAwesomeIcon icon={m.icon} size="lg" />
              </div>
              <span>{m.label}</span>
            </div>
            <input
              id={m.id}
              name="paymentMethod"
              type="radio"
              value={m.val}
              checked={paymentMethod === m.val}
              onChange={() => setPaymentMethod(m.val)}
              className="w-6 h-6 accent-[#0F60FF]"
            />
          </label>
        ))}
      </fieldset>
    </div>
  );
}
