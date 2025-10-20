import React, { useRef, useImperativeHandle, forwardRef } from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";

// 1. Impor modul dengan cara yang benar.
import "highcharts/modules/exporting";

// Komponen dibungkus dengan forwardRef untuk menerima ref dari induk
const GrafikBatangDashboard = forwardRef((props, ref) => {
  const chartRef = useRef(null);

  const chartOptions = {
    chart: {
      type: "column",
      height: 300,
    },
    title: {
      text: null,
    },
    xAxis: {
      categories: [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "Mei",
        "Jun",
        "Jul",
        "Agu",
        "Sep",
        "Okt",
        "Nov",
        "Des",
      ],
      title: {
        text: null,
      },
    },
    yAxis: {
      min: 0,
      title: {
        text: "Pendapatan (Rp)",
      },
      labels: {
        overflow: "justify",
        formatter: function () {
          if (this.value >= 1000000)
            return "Rp " + this.value / 1000000 + " Jt";
          if (this.value >= 1000) return "Rp " + this.value / 1000 + " Rb";
          return "Rp " + this.value;
        },
      },
    },
    tooltip: {
      formatter: function () {
        return `<b>Bulan ${
          this.x
        }</b><br/>Pendapatan: <b>Rp ${Highcharts.numberFormat(
          this.y,
          0,
          ",",
          "."
        )}</b>`;
      },
    },
    plotOptions: {
      column: {
        dataLabels: { enabled: false },
        color: "#0F60FF",
      },
    },
    legend: {
      enabled: false,
    },
    credits: {
      enabled: false,
    },
    exporting: {
      enabled: true,
      buttons: {
        contextButton: {
          enabled: false,
        },
      },
    },
    series: [
      {
        name: "Pendapatan",
        data: [
          5500000, 4200000, 6100000, 3800000, 7852000, 8200000, 7300000,
          5900000, 6800000, 8100000, 4500000, 9100000,
        ],
      },
    ],
  };
  useImperativeHandle(ref, () => ({
    showExportMenu() {
      if (chartRef.current) {
        const chart = chartRef.current.chart;

        // TANDA PERBAIKAN: Mengganti .showExportMenu() yang tidak ada dengan .contextMenu() Highcharts.
        if (chart && chart.contextMenu) {
          // Mengambil item menu ekspor default dari opsi global Highcharts
          const defaultMenuItems =
            Highcharts.getOptions().exporting.buttons.contextButton.menuItems;

          // Menentukan posisi menu (dapat disesuaikan)
          // Ini akan membuat menu muncul di dekat sudut kanan atas area plot.
          const x = chart.plotLeft + chart.plotWidth - 10;
          const y = chart.plotTop + 10;

          // Memanggil fungsi contextMenu untuk menampilkan menu ekspor
          chart.contextMenu(defaultMenuItems, x, y);
        }
      }
    },
  }));

  return (
    <div>
      <HighchartsReact
        highcharts={Highcharts}
        options={chartOptions}
        ref={chartRef}
      />
    </div>
  );
});

export default GrafikBatangDashboard;
