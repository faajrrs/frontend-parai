import React from "react";

export default function KeranjangFormPemesan({ customer, setCustomer }) {
  return (
    <form onSubmit={e => e.preventDefault()} className="mt-6 space-y-4">
      <div className="bg-white rounded-xl shadow-md p-4 space-y-4">
        {[
          { 
            id: "name", 
            label: "Nama Pemesan*", 
            placeholder: "Masukkan Nama Pemesan", 
            value: customer.name 
          },
          { 
            id: "contact", 
            label: "Nomor Kontak*", 
            placeholder: "Masukkan Nomer WhatsApp", 
            value: customer.contact 
          },
          { 
            id: "tableRoom", 
            label: "Nomor Meja / Kamar*", 
            placeholder: "Masukkan No. Meja / Kamar", 
            value: customer.tableRoom 
          }
        ].map(field => (
          <div key={field.id}>
            <label htmlFor={field.id} className="block text-[#292929] text-sm mb-1">
              {field.label}
            </label>
            <input
              id={field.id}
              type="text"
              value={field.value || ""}
              onChange={e => setCustomer(prev => ({ ...prev, [field.id]: e.target.value }))}
              required
              className="w-full border border-[#c8c8c8] rounded-md px-3 py-2 focus:ring-2 focus:ring-[#c8c8c8] focus:border-transparent focus:outline-none transition-all duration-200"
              placeholder={field.placeholder}
            />
          </div>
        ))}
      </div>
    </form>
  );
}