import React, { useState, useEffect, useRef } from "react";
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const TanggalLaporan = ({
  selectedStartDate,
  selectedEndDate,
  setSelectedStartDate,
  setSelectedEndDate,
  isOpen,
  setIsOpen,
  updateInput,
}) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const datepickerRef = useRef(null);

  // Logic to close date picker when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        datepickerRef.current &&
        !datepickerRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [setIsOpen]);

  const monthNames = [
    "Januari",
    "Februari",
    "Maret",
    "April",
    "Mei",
    "Juni",
    "Juli",
    "Agustus",
    "September",
    "Oktober",
    "November",
    "Desember",
  ];
  const dayNames = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];

  const renderCalendar = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const firstDayOfMonth = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysArray = [];

    for (let i = 0; i < firstDayOfMonth; i++) {
      daysArray.push(<div key={`empty-${i}`}></div>);
    }

    for (let i = 1; i <= daysInMonth; i++) {
      const day = new Date(year, month, i);
      // Format YYYY-MM-DD
      const dayString = `${day.getFullYear()}-${(day.getMonth() + 1)
        .toString()
        .padStart(2, "0")}-${i.toString().padStart(2, "0")}`;

      let className =
        "flex items-center justify-center cursor-pointer w-full h-8 rounded-md text-[#292929] hover:bg-[#EFEFEF] transition-colors duration-150 text-sm font-medium";

      const isStartDate = selectedStartDate === dayString;
      const isEndDate = selectedEndDate === dayString;
      const inRange =
        selectedStartDate &&
        selectedEndDate &&
        new Date(dayString) > new Date(selectedStartDate) &&
        new Date(dayString) < new Date(selectedEndDate);

      if (isStartDate || isEndDate) {
        className =
          "flex items-center justify-center cursor-pointer w-full h-8 bg-[#3B82F6] text-white transition-colors duration-150 text-sm font-medium";
        if (isStartDate && isEndDate) {
          className += " rounded-md";
        } else if (isStartDate) {
          className += " rounded-l-md rounded-r-none";
        } else if (isEndDate) {
          className += " rounded-r-md rounded-l-none";
        }
      } else if (inRange) {
        className =
          "flex items-center justify-center cursor-pointer w-full h-8 bg-[#C8DAF8] text-[#292929] rounded-none text-sm font-medium";
      }

      daysArray.push(
        <div
          key={i}
          className={className}
          data-date={dayString}
          onClick={() => handleDayClick(dayString)}
        >
          {i}
        </div>
      );
    }

    return daysArray;
  };

  const handleDayClick = (dayString) => {
    if (!selectedStartDate || (selectedStartDate && selectedEndDate)) {
      // Start of a new range or reset
      setSelectedStartDate(dayString);
      setSelectedEndDate(null);
    } else {
      // Second date selected
      if (dayString < selectedStartDate) {
        // Swap start/end if the new date is earlier
        setSelectedEndDate(selectedStartDate);
        setSelectedStartDate(dayString);
      } else {
        setSelectedEndDate(dayString);
      }
    }
  };

  const handleApply = () => {
    setIsOpen(false);
  };

  const handleReset = () => {
    setSelectedStartDate(null);
    setSelectedEndDate(null);
    setIsOpen(false);
  };

  return (
    <div className="relative z-20" ref={datepickerRef}>
      <div className="relative">
        <button
          // min-w-[130px] telah dihapus untuk memungkinkan tombol mengecil
          className="bg-white text-[#292929] border-1 border-[#EFEFEF] text-sm font-semibold px-3 py-2 rounded-md flex items-center gap-2 hover:bg-[#EFEFEF] w-fit"
          onClick={() => setIsOpen(!isOpen)}
        >
          <CalendarDays size={19} className="text-[#C8C8C8]" />
          
          {updateInput !== "dd / mm / yyy" ? (
            // Tampilkan tanggal yang sudah dipilih (All Screens)
            <span className="text-[#292929] font-medium text-sm">
              {updateInput}
            </span>
          ) : (
            // Tampilkan placeholder, HANYA di layar besar (lg:block)
            <span className="text-[#C8C8C8] font-normal text-sm hidden lg:block">
              {updateInput}
            </span>
          )}
        </button>

        {isOpen && (
          <div
            id="datepicker-container"
            className="absolute mt-2 rounded-lg border border-[#EFEFEF] bg-white p-4 shadow-lg w-[320px] left-0 md:w-auto z-30"
          >
            <div className="flex items-center justify-between mb-4">
              <button
                id="prevMonth"
                className="p-2 rounded-full text-[#292929] hover:bg-[#EFEFEF]"
                onClick={() =>
                  setCurrentDate(
                    new Date(currentDate.setMonth(currentDate.getMonth() - 1))
                  )
                }
              >
                <ChevronLeft size={22} className="text-[#292929]" />
              </button>
              <div
                id="currentMonth"
                className="text-lg font-semibold text-[#292929] flex"
              >
                <span className="mr-1">
                  {monthNames[currentDate.getMonth()]}
                </span>
                <span>{currentDate.getFullYear()}</span>
              </div>
              <button
                id="nextMonth"
                className="p-2 rounded-full text-[#292929] hover:bg-[#EFEFEF]"
                onClick={() =>
                  setCurrentDate(
                    new Date(currentDate.setMonth(currentDate.getMonth() + 1))
                  )
                }
              >
                <ChevronRight size={22} className="text-[#292929]" />
              </button>
            </div>
            {/* Header Hari */}
            <div className="grid grid-cols-7 gap-1 text-xs font-medium text-[#888888] mb-2">
              {dayNames.map((day) => (
                <div key={day} className="text-center">
                  {day}
                </div>
              ))}
            </div>
            {/* Kalender */}
            <div id="days-container" className="grid grid-cols-7 gap-1">
              {renderCalendar()}
            </div>
            {/* Tombol Sebaris (Apply/Cancel) */}
            <div className="mt-4 pt-3 flex justify-end space-x-2.5 border-t border-[#EFEFEF]">
              <button
                id="cancelButton"
                className="rounded-md border border-[#3B82F6] px-4 py-1.5 text-sm font-medium text-[#3B82F6] hover:bg-[#DAE7FB]"
                onClick={handleReset}
              >
                Batalkan
              </button>

              <button
                id="applyButton"
                className="rounded-md bg-[#3B82F6] px-4 py-1.5 text-sm font-medium text-white hover:bg-[#1C64F2]"
                onClick={handleApply}
              >
                Terapkan
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TanggalLaporan;