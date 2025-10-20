import React from 'react';

export default function DetailContent({ imgSrc, imgAlt, name, qty, description, price }) {
  return (
    <article
      aria-label={`${name} item pesanan`}
      className="bg-white rounded-xl shadow-md flex p-3 mb-4 items-center w-full max-w-sm md:max-w-md lg:max-w-lg mx-auto"
    >
      <img
        src={imgSrc}
        alt={imgAlt}
        className="rounded-lg flex-shrink-0 w-24 h-24 object-cover"
        width="96"
        height="96"
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = `https://placehold.co/96x96/E0E0E0/292929?text=Image`;
        }}
      />
      <div className="ml-3 flex-grow flex flex-col justify-between h-24">
        <div>
          <h4 className="font-bold text-[#292929] text-base md:text-lg mb-0">
            {name} <span className="font-normal text-sm md:text-base">x{qty}</span>
          </h4>
          <p className="text-[#292929] text-sm">{description}</p>
        </div>
        <div className="flex justify-end items-end w-full">
          <div className="text-[#118C4F] font-semibold text-lg md:text-xl whitespace-nowrap">Rp {price}</div>
        </div>
      </div>
    </article>
  );
}