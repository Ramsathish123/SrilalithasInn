import React from "react";
import { Box } from "@chakra-ui/react";
import { Line } from "react-chartjs-2";
import StatsCards from "../components/StatsCards";   // ⬅️ import your stats cards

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
      borderColor: "rgba(75,192,192,1)",
      backgroundColor: "rgba(75,192,192,0.2)",
      tension: 0.4,
    },
  ],
};

const lineOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: true },
  },
};

export default function Home() {
  return (
    <>
      {/* Replace old white boxes with StatsCards */}
      <StatsCards />

      {/* Chart Section */}
      <Box bg="white" p="6" borderRadius="xl" shadow="sm" mt="6" w="full" h="300px">
        <Line data={lineData} options={lineOptions} />
      </Box>
    </>
  );
}
