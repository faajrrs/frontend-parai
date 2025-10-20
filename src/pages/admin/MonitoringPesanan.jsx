import React, { useState, useEffect, useMemo } from "react";
import { Search, ChevronDown, Info } from "lucide-react";
import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import Sidebarr from "../../components/admin/Sidebarr";
import HeaderMonitoringPesanan from "../../components/admin/header/HeaderMonitoringPesanan";
import TabelMonitoringPesanan from "../../components/admin/tabel/TabelMonitoringPesanan";
import DetailMonitoringPesanan from "../../components/admin/detail/DetailMonitoringPesanan";

const MonitoringPesanan = () => {
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(true);
  const [filterStatus, setFilterStatus] = useState("Semua");
  const [searchTerm, setSearchTerm] = useState("");
  const [activePage, setActivePage] = useState(() => {
    const savedPage = localStorage.getItem("activePage");
    return savedPage || "monitoring";
  });

  // Function to handle link clicks and update activePage state
  const handleNavLinkClick = (e, pageName) => {
    e.preventDefault();
    setActivePage(pageName);
  };

  const toggleSidebar = () => {
    setIsSidebarExpanded(!isSidebarExpanded);
  };

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setIsSidebarExpanded(false);
      } else {
        setIsSidebarExpanded(true);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Update localStorage whenever activePage changes
  useEffect(() => {
    localStorage.setItem("activePage", activePage);
  }, [activePage]);

  const getTextFromReactElement = (element) => {
    if (typeof element === "string") {
      return element;
    }
    if (Array.isArray(element)) {
      return element.map(getTextFromReactElement).join(" ");
    }
    if (element && element.props && element.props.children) {
      return getTextFromReactElement(element.props.children);
    }
    return "";
  };

  const data = useMemo(
    () => [
      {
        time: "29 Mei 2024, 10:30 WIB",
        customer: (
          <>
            Bpk. Budi <br /> (Meja-12)
          </>
        ),
        paymentMethod: "Digital Payments",
        total: "Rp 150.000",
        status: "Pesanan Baru",
      },
      {
        time: "29 Mei 2024, 10:15 WIB",
        customer: (
          <>
            Ibu Sari <br /> (Meja-08)
          </>
        ),
        paymentMethod: "Digital Payments",
        total: "Rp 275.000",
        status: "Sedang Disiapkan",
      },
      {
        time: "29 Mei 2024, 09:45 WIB",
        customer: (
          <>
            Pak Ahmad <br /> (Kamar-015)
          </>
        ),
        paymentMethod: "Tunai",
        total: "Rp 320.000",
        status: "Dalam Pengantaran",
      },
      {
        time: "29 Mei 2024, 09:30 WIB",
        customer: (
          <>
            Ibu Rina <br /> (Meja-05)
          </>
        ),
        paymentMethod: "Tunai",
        total: "Rp 180.000",
        status: "Selesai",
      },
      {
        time: "29 Mei 2024, 09:00 WIB",
        customer: (
          <>
            Pak Joko <br /> (Kamar-012)
          </>
        ),
        paymentMethod: "Digital Payments",
        total: "Rp 225.000",
        status: "Dibatalkan",
      },
      {
        time: "29 Mei 2024, 09:00 WIB",
        customer: (
          <>
            Pak Joko <br /> (Kamar-012)
          </>
        ),
        paymentMethod: "Digital Payments",
        total: "Rp 225.000",
        status: "Dibatalkan",
      },
      {
        time: "29 Mei 2024, 09:00 WIB",
        customer: (
          <>
            Pak Joko <br /> (Kamar-012)
          </>
        ),
        paymentMethod: "Digital Payments",
        total: "Rp 225.000",
        status: "Dibatalkan",
      },
      {
        time: "29 Mei 2024, 09:00 WIB",
        customer: (
          <>
            Pak Joko <br /> (Kamar-012)
          </>
        ),
        paymentMethod: "Digital Payments",
        total: "Rp 225.000",
        status: "Dibatalkan",
      },
    ],
    []
  );

  const columns = useMemo(
    () => [
      {
        Header: "Waktu Pesanan",
        accessor: "time",
      },
      {
        Header: (
          <>
            Pemesan <br /> (Meja/Kamar)
          </>
        ),
        accessor: "customer",
      },
      {
        Header: "Total Harga",
        accessor: "total",
      },
      {
        Header: "Metode Pembayaran",
        accessor: "paymentMethod",
      },
      {
        Header: "Status",
        accessor: "status",
        Cell: ({ value }) => <span className="font-semibold">{value}</span>,
      },
      {
        Header: "Aksi",
        accessor: "aksi",
        disableSortBy: true,
        Cell: ({ row }) => (
          <button
            className="bg-[#D7EAFF] text-[#0F60FF] text-xs font-semibold px-3 py-1 rounded-lg flex items-center gap-[5px] transition-all hover:bg-[#0F60FF] hover:text-white transform hover:scale-105"
            onClick={() => setActivePage("detail-monitoring")}
          >
            <Info size={13} /> Detail
          </button>
        ),
      },
    ],
    []
  );

  const filteredData = useMemo(() => {
    let result = data;
    if (filterStatus !== "Semua") {
      result = result.filter((item) => item.status === filterStatus);
    }
    if (searchTerm) {
      result = result.filter((item) =>
        getTextFromReactElement(item.customer)
          .toLowerCase()
          .includes(searchTerm.toLowerCase())
      );
    }
    return result;
  }, [data, filterStatus, searchTerm]);

  const statusOptions = [
    "Semua",
    "Pesanan Baru",
    "Sedang Disiapkan",
    "Dalam Pengantaran",
    "Selesai",
    "Dibatalkan",
  ];

  const renderContent = () => {
    if (activePage === "detail-monitoring") {
      return <DetailMonitoringPesanan setActivePage={setActivePage} />;
    }

    return (
      <div className="p-1">
        <div className="flex flex-col md:flex-row md:items-center md:gap-4 mb-4">
          <div className="flex items-center gap-2 mb-4 md:mb-0">
            <label className="text-[#292929] text-sm font-semibold">
              Filter Status:
            </label>
            <Menu as="div" className="relative inline-block text-left">
              <MenuButton className="inline-flex items-center w-full justify-center gap-x-1.5 rounded-md bg-white px-3 py-2 text-sm font-semibold text-[#292929] shadow-sm ring-1 ring-inset ring-[#d1d5dc] hover:bg-[#f9fafb]">
                {filterStatus}
                <ChevronDown
                  aria-hidden="true"
                  className="-mr-1 size-5 text-[#292929]"
                />
              </MenuButton>
              <MenuItems
                transition
                className="absolute z-10 mt-2 w-56 origin-top-left rounded-md bg-white shadow-lg ring-1 ring-[#292929] ring-opacity-5 transition focus:outline-none data-[closed]:scale-95 data-[closed]:transform data-[closed]:opacity-0 data-[enter]:duration-100 data-[leave]:duration-75 data-[enter]:ease-out data-[leave]:ease-in"
              >
                <div className="py-1">
                  {statusOptions.map((status) => (
                    <MenuItem key={status}>
                      {({ active }) => (
                        <button
                          onClick={() => setFilterStatus(status)}
                          className={`block px-4 py-2 text-sm w-full text-left ${
                            active
                              ? "bg-[#f8f8f8] text-[#292929]"
                              : "text-[#292929]"
                          }`}
                        >
                          {status}
                        </button>
                      )}
                    </MenuItem>
                  ))}
                </div>
              </MenuItems>
            </Menu>
          </div>
          <div className="ml-auto w-full bottom-2 md:w-64 relative">
            <input
              type="search"
              placeholder="Cari Pemesan"
              className="w-full bg-white rounded-md shadow-sm py-2 px-7 text-sm text-[#292929] placeholder-[#C8C8C8] focus:outline-none focus:ring-1 focus:ring-[#C8C8C8] pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Search
              size={20}
              className="absolute left-3 top-[9px] text-[#C8C8C8]"
            />
          </div>
        </div>
        <TabelMonitoringPesanan
          columns={columns}
          data={filteredData}
          setActivePage={setActivePage}
        />
      </div>
    );
  };

  return (
    <div className="font-sans flex bg-[#f4f8fc] min-h-screen">
      <Sidebarr
        currentPage={activePage}
        isExpanded={isSidebarExpanded}
        toggleExpand={toggleSidebar}
        onNavLinkClick={handleNavLinkClick}
      />
      <div className="flex-1 flex flex-col overflow-hidden h-screen">
        <HeaderMonitoringPesanan title="Monitoring Pesanan" />
        <main className="flex-1 p-6 overflow-y-auto hide-scrollbar">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default MonitoringPesanan;