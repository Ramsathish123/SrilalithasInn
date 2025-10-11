import React from "react";
import { Box } from "@chakra-ui/react";
import { Line } from "react-chartjs-2";
import StatsCards from "../components/StatsCards"; // ⬅️ already themed

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const lineData = {
  labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  datasets: [
    {
      label: "Revenue",
      data: [120, 150, 170, 140, 200, 230, 210],
      borderColor: "rgba(128,90,213,1)",        // purple theme
      backgroundColor: "rgba(128,90,213,0.2)",  // light purple fill
      tension: 0.4,
      pointBackgroundColor: "rgba(128,90,213,1)",
    },
  ],
};

const lineOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { 
      display: true,
      labels: { color: "#5B2C6F" } // dark purple legend
    },
  },
  scales: {
    x: { ticks: { color: "#5B2C6F" } },
    y: { ticks: { color: "#5B2C6F" } },
  },
};

export default function Home() {
  return (
    <>
      {/* Stats Cards Section */}
      <StatsCards />

      {/* Chart Section */}
      <Box
        bg="white"
        p={6}
        borderRadius="2xl"
        shadow="xl"
        mt={6}
        w="full"
        h="300px"
        _hover={{ transform: "translateY(-2px)", boxShadow: "2xl", transition: "all 0.3s" }}
      >
        <Line data={lineData} options={lineOptions} />
      </Box>
    </>
  );
}
