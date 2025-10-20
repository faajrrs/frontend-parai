import React from 'react';

const KeranjangModal = ({ 
  show, 
  onClose, 
  editingItem, 
  tempNote, 
  setTempNote, 
  onSave 
}) => {
  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-[#292929] bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl p-6 w-full max-w-md">
        <h3 className="font-bold text-lg mb-4">
          Catatan Khusus ({editingItem?.title})
        </h3>
        <textarea
          value={tempNote}
          onChange={(e) => setTempNote(e.target.value)}
          className="w-full border border-[#c8c8c8] rounded-lg p-3 mb-4"
          rows="3"
          placeholder="Masukkan catatan khusus..."
        />
        <div className="flex justify-end space-x-3">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-[#EDEDED] border border-[#c8c8c8] rounded-lg transform transition-transform hover:scale-105"
          >
            Batal
          </button>
          <button
            onClick={onSave}
            className="px-4 py-2 bg-[#0F60FF] text-white rounded-lg transform transition-transform hover:scale-105"
          >
            Simpan
          </button>
        </div>
      </div>
    </div>
  );
};

export default KeranjangModal;