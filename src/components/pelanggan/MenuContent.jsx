import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus } from "@fortawesome/free-solid-svg-icons";

const MenuContent = ({ items }) => {
  return (
    <div className="bg-[#F4F7FA] pb-28 pt-2">
      <div className="max-w-full mx-auto px-0 sm:px-4">
        {items.length === 0 ? (
          <div className="text-center py-10 px-3">
            <p className="text-gray-500">Tidak ada menu ditemukan</p>
          </div>
        ) : (
          <ul className="space-y-4 px-3">
            {items.map(item => (
              <li key={item.title}>
                <article className="w-full bg-white rounded-xl shadow p-3 flex">
                  <div className="flex-shrink-0 mr-3 flex items-center">
                    <img
                      src={item.img}
                      alt={item.title}
                      className="w-24 h-24 rounded-lg object-cover"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = "https://via.placeholder.com/96";
                      }}
                    />
                  </div>
                  
                  <div className="flex-1 flex flex-col justify-center">
                    <div className="mb-1">
                      <h3 className="font-semibold text-base text-[#292929] leading-tight">
                        {item.title}
                      </h3>
                      <p className="text-[#656565] text-sm leading-tight">
                        {item.desc}
                      </p>
                    </div>
                    <div className="text-sm font-bold text-[#292929]">
                      {item.originalPrice && (
                        <span className="line-through text-[#bdbdbd] mr-2.5">
                          {item.originalPrice}
                        </span>
                      )}
                      <span>{item.price}</span>
                    </div>
                  </div>
                  <button
                    aria-label={`Tambah ${item.title}`}
                    className="bg-[#0F60FF] hover:bg-[#0D50DF] text-white rounded-full w-9 h-9 flex items-center justify-center flex-shrink-0 self-end transform transition-transform hover:scale-105"
                  >
                    <FontAwesomeIcon icon={faPlus} />
                  </button>
                </article>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default MenuContent;