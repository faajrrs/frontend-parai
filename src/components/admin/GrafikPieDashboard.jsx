import React from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";

// Memuat modul accessibility (untuk menghilangkan warning di konsol)
import "highcharts/modules/accessibility";
import "highcharts/modules/exporting"; // Walaupun tidak diekspor, ini memastikan ekspor Highcharts berfungsi

const GrafikPieDashboard = () => {
  // Data mock untuk 5 Item Terlaris (dalam jumlah unit terjual)
  const topSellingData = [
    { name: "Ayam Goreng", y: 180, color: "#133895" },
    { name: "Tuna Bakar", y: 120, color: "#0A4AEB" },
    { name: "Nasi Goreng", y: 90, color: "#2882FF" },
    { name: "Sate Lilit", y: 70, color: "#50A7FF" },
    { name: "Nasi Uduk", y: 40, color: "#90CFFF" },
  ];

  const chartOptions = {
    chart: {
      type: "pie",
      height: 250, // Sesuaikan tinggi agar pas di dalam card
      style: { fontFamily: "Inter, sans-serif" }, // Hindari rendering di luar card
      spacingTop: 10,
      spacingBottom: 10,
    },
    title: { text: null },
    tooltip: {
      pointFormat:
        "{series.name}: <b>{point.y} Item</b> ({point.percentage:.1f}%)",
    },
    plotOptions: {
      pie: {
        allowPointSelect: true,
        cursor: "pointer",
        innerSize: "40%", // Donut style
        size: "100%",
        dataLabels: {
          enabled: true,
          format: "{point.name}: {point.percentage:.1f} %",
          distance: -20, // Letakkan label di dalam donut
          style: {
            color: "white",
          },
        },
        showInLegend: false, // Legend ditampilkan di bawah chart
      },
    }, // Konfigurasi Series
    series: [
      {
        name: "Penjualan",
        data: topSellingData,
      },
    ], // Opsi umum
    credits: { enabled: false },
    exporting: { enabled: false }, // Nonaktifkan exporting di pie chart ini
  };

  return (
    <div className="p-2">
      <HighchartsReact highcharts={Highcharts} options={chartOptions} />
    </div>
  );
};

export default GrafikPieDashboard;
