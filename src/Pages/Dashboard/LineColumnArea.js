import React from "react";
import ReactApexChart from "react-apexcharts";

const BarChartData = {
  series: [
    {
      name: "Data",
      data: [2200, 1100, 2500, 1600, 3400, 2500, 800, 1200], // Example data
    },
  ],
  options: {
    chart: {
      type: "bar",
      height: 350,
      toolbar: {
        show: false,
      },
    },
    plotOptions: {
      bar: {
        columnWidth: "40%",
        borderRadius: 4,
      },
    },
    dataLabels: {
      enabled: false,
    },
    stroke: {
      show: false,
    },
    xaxis: {
      categories: [
        "week 1",
        "week 2",
        "week 3",
        "week 4",
        "week 5",
        "week 6",
        "week 7",
        "week 8",
      ],
      labels: {
        style: {
          fontSize: "12px",
        },
      },
    },
    yaxis: {
      labels: {
        formatter: (val) => `${val / 1000}k`,
        style: {
          fontSize: "12px",
        },
      },
    },
    fill: {
      type: "gradient",
      gradient: {
        shade: "light",
        type: "vertical",
        gradientToColors: ["#fb4d53"],
        stops: [0, 100],
        colorStops: [
          {
            offset: 0,
            color: "#fb4d53",
            opacity: 1,
          },
          {
            offset: 100,
            color: "#fb4d53",
            opacity: 0.2,
          },
        ],
      },
    },
    colors: ["#fb4d53"],
    grid: {
      show: false,
    },
    legend: {
      show: false,
    },
    tooltip: {
      y: {
        formatter: (val) => `${val}`,
      },
    },
  },
};

const CustomBarChart = () => {
  return (
    <ReactApexChart
      options={BarChartData.options}
      series={BarChartData.series}
      type="bar"
      height={350}
    />
  );
};

export default CustomBarChart;
