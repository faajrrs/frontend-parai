import React, { useState } from "react";
import KeranjangHeader from "../../components/pelanggan/KeranjangHeader";
import KeranjangItem from "../../components/pelanggan/KeranjangItem";
import KeranjangTotal from "../../components/pelanggan/KeranjangTotal";
import KeranjangFormPemesan from "../../components/pelanggan/KeranjangFormPemesan";
import KeranjangMetodePembayaran from "../../components/pelanggan/KeranjangMetodePembayaran";
import KeranjangFooter from "../../components/pelanggan/KeranjangFooter";
import KeranjangModal from "../../components/pelanggan/KeranjangModal"; // Import komponen modal baru

export default function KeranjangPesanan() {
  const [items, setItems] = useState([
    {
      id: 1,
      img: "imgmenu/nasi goreng telur.jpg",
      title: "Nasi Goreng Telur",
      note: "Extra pedas",
      originalPrice: 20000,
      discountedPrice: 15000,
      quantity: 1,
    },
    {
      id: 2,
      img: "imgmenu/sate ayam.jpg",
      title: "Sate Ayam",
      note: "+ Tambahkan Catatan",
      price: 30000,
      quantity: 1,
    },
    {
      id: 3,
      img: "imgmenu/teh.jpg",
      title: "Teh Manis",
      note: "+ Tambahkan Catatan",
      originalPrice: 8000,
      discountedPrice: 3000,
      quantity: 1,
    },
    {
      id: 4,
      img: "imgmenu/jasmine tea.jpg",
      title: "Jasmine Tea",
      note: "+ Tambahkan Catatan",
      price: 3000,
      quantity: 1,
    },
    {
      id: 5,
      img: "imgmenu/croissant.jpg",
      title: "Croissant",
      note: "+ Tambahkan Catatan",
      price: 8000,
      quantity: 1,
    },
  ]);
  
  const [customer, setCustomer] = useState({
    name: "",
    contact: "",
    tableRoom: "",
  });
  
  const [paymentMethod, setPaymentMethod] = useState(null);
  
  // State untuk modal catatan
  const [showNoteModal, setShowNoteModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [tempNote, setTempNote] = useState("");

  // Handlers untuk kuantitas
  const increaseQty = (id) => setItems(prev => 
    prev.map(i => i.id === id ? { ...i, quantity: i.quantity + 1 } : i)
  );
  
  const decreaseQty = (id) => setItems(prev => 
    prev.map(i => 
      i.id === id && i.quantity > 1 ? { ...i, quantity: i.quantity - 1 } : i
    )
  );
  
  const deleteItem = (id) => setItems(prev => prev.filter(i => i.id !== id));

  // Handler untuk membuka modal catatan
  const openNoteModal = (item) => {
    setEditingItem(item);
    setTempNote(item.note === "+ Tambahkan Catatan" ? "" : item.note);
    setShowNoteModal(true);
  };

  // Handler untuk menyimpan catatan
  const saveNote = () => {
    setItems(prev => 
      prev.map(item => 
        item.id === editingItem.id 
          ? { ...item, note: tempNote.trim() || "+ Tambahkan Catatan" } 
          : item
      )
    );
    setShowNoteModal(false);
  };

  // Handler untuk menutup modal
  const closeModal = () => {
    setShowNoteModal(false);
  };

  // Kalkulasi harga
  const totalDiscount = items.reduce((sum, i) => {
    if (i.originalPrice && i.discountedPrice) {
      return sum + (i.originalPrice - i.discountedPrice) * i.quantity;
    }
    return sum;
  }, 0);

  const subtotal = items.reduce((sum, i) => {
    const price = i.discountedPrice || i.price;
    return sum + price * i.quantity;
  }, 0);
  
  const tax = Math.round(subtotal * 0.11);
  const total = subtotal + tax;

  const handleSubmit = () => {
    alert("Pesanan dikirim!");
  };

  return (
    <div className="bg-gray-50 min-h-screen pb-24 text-gray-900 relative">
      <KeranjangHeader />
      <main className="max-w-[440px] sm:max-w-[834px] mx-auto px-4 py-4 sm:px-6 sm:py-6">
        <KeranjangItem
          items={items}
          increaseQty={increaseQty}
          decreaseQty={decreaseQty}
          deleteItem={deleteItem}
          onEditNote={openNoteModal}
        />
        <KeranjangTotal
          subtotal={subtotal}
          discount={totalDiscount}
          tax={tax}
          total={total}
        />
        <KeranjangFormPemesan customer={customer} setCustomer={setCustomer} />
        <KeranjangMetodePembayaran
          paymentMethod={paymentMethod}
          setPaymentMethod={setPaymentMethod}
        />
      </main>
      <KeranjangFooter onSubmit={handleSubmit} />
      
      {/* Gunakan komponen modal baru */}
      <KeranjangModal
        show={showNoteModal}
        onClose={closeModal}
        editingItem={editingItem}
        tempNote={tempNote}
        setTempNote={setTempNote}
        onSave={saveNote}
      />
    </div>
  );
}