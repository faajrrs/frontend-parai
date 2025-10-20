import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEdit, faTrashAlt, faMinus, faPlus } from "@fortawesome/free-solid-svg-icons";

export default function KeranjangItem({ 
  items, 
  increaseQty, 
  decreaseQty, 
  deleteItem,
  onEditNote
}) {
  return (
    <div className="max-h-[400px] overflow-y-auto no-scrollbar">
      <ul className="space-y-4 pl-0">
        {items.map(item => {
          // Tentukan apakah catatan masih placeholder
          const isPlaceholder = item.note === "+ Tambahkan Catatan";
          
          return (
            <li key={item.id}>
              <div className="bg-white rounded-xl shadow-md p-3 flex items-start space-x-2 relative">
                <img 
                  src={item.img} 
                  alt={item.title} 
                  className="w-20 h-20 rounded-lg object-cover" 
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "https://via.placeholder.com/80?text=Image+Error";
                  }}
                />
                <div className="flex-1 flex items-start justify-between">
                  <div className="space-y-0">
                    <h3 className="font-semibold text-base leading-tight">{item.title}</h3>
                    
                    {/* Bagian catatan yang bisa diklik */}
                    <button 
                      onClick={() => onEditNote(item)}
                      className="text-left w-full"
                    >
                      <p className={`text-sm leading-tight flex items-center ${
                        isPlaceholder 
                          ? "text-[#7b7b7b] italic" 
                          : "text-[#676767]"
                      }`}>
                        {item.note}
                        {!isPlaceholder && (
                          <FontAwesomeIcon 
                            icon={faEdit} 
                            className="text-[#676767] text-xs ml-1" 
                          />
                        )}
                      </p>
                    </button>
                    
                    <div className="mt-3 text-sm font-bold text-[#292929] leading-tight">
                      {item.originalPrice && (
                        <span className="line-through text-[#bdbdbd] mr-1">
                          Rp {item.originalPrice.toLocaleString("id-ID")}
                        </span>
                      )}
                      <span>
                        Rp {
                          (item.discountedPrice || item.price).toLocaleString("id-ID")
                        }
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 ml-4">
                    <button 
                      onClick={() => decreaseQty(item.id)} 
                      className="w-8 h-8 border border-[#0F60FF] text-[#0F60FF] rounded-full flex items-center justify-center transform transition-transform hover:scale-105"
                    >
                      <FontAwesomeIcon icon={faMinus} />
                    </button>
                    <span className="font-semibold">{item.quantity}</span>
                    <button 
                      onClick={() => increaseQty(item.id)} 
                      className="w-8 h-8 bg-[#0F60FF] text-white rounded-full flex items-center justify-center transform transition-transform hover:scale-105"
                    >
                      <FontAwesomeIcon icon={faPlus} />
                    </button>
                  </div>
                </div>
                <button 
                  onClick={() => deleteItem(item.id)} 
                  className="absolute bottom-3 right-3 text-[#FF0000] text-xl"
                >
                  <FontAwesomeIcon icon={faTrashAlt} />
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}