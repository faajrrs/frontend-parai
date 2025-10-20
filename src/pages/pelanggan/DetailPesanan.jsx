import React from 'react';
import DetailHeader from '../../components/pelanggan/DetailHeader';
import DetailRingkasanPesanan from '../../components/pelanggan/DetailRingkasanPesanan';
import DetailContent from '../../components/pelanggan/DetailContent';

export default function DetailPesanan() {
  const handleBackClick = () => {
    window.history.back();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F7FA] font-sans">
      <DetailHeader onBackClick={handleBackClick} />
      
      <main className="flex-grow px-3 py-4 w-full">
        <DetailRingkasanPesanan />
        
        <section
          className="w-full max-w-sm md:max-w-md lg:max-w-lg mx-auto"
          aria-label="Daftar Item Pesanan"
        >
          <h3 className="font-extrabold text-[#292929] text-xl md:text-2xl mb-3">Daftar Item Pesanan</h3>
          
          <DetailContent
            imgSrc="https://storage.googleapis.com/a1aa/image/eb39e65b-9a04-4afa-1c39-3a05f177929e.jpg"
            imgAlt="Piring Nasi Goreng Telur dengan sayuran dan telur"
            name="Nasi Goreng Telur"
            qty={2}
            description="Pedas Sedang"
            price="15,000"
          />
          
          <DetailContent
            imgSrc="https://storage.googleapis.com/a1aa/image/79f9e064-ec1f-4051-5f32-743332a3a68c.jpg"
            imgAlt="Cangkir putih Teh panas di tatakan dengan sendok"
            name="Teh"
            qty={2}
            description="Teh Panas"
            price="3,000"
          />
        </section>
      </main>
    </div>
  );
}