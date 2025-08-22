import React from "react";
import { Bar } from "react-chartjs-2";
import { Chart as ChartJS, Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale } from "chart.js";

ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale);

const MonthlyChart = ({ transactions = [] }) => {
  // Fallback: If transactions is null/undefined, default to empty array

  const monthlyData = Array(12).fill(0);

  if (transactions && transactions.length > 0) {
    transactions.forEach((txn) => {
      const date = new Date(txn.date);
      const month = date.getMonth(); // 0 = Jan, 11 = Dec
      monthlyData[month] += txn.type === "income" ? txn.amount : -txn.amount;
    });
  }

  const data = {
    labels: [
      "Jan", "Feb", "Mar", "Apr", "May", "Jun",
      "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
    ],
    datasets: [
      {
        label: "Net Balance (Income - Expenses)",
        data: monthlyData,
        backgroundColor: "rgba(75, 192, 192, 0.6)",
        borderColor: "rgba(75, 192, 192, 1)",
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="chart-container">
      <h2 className="text-xl font-bold mb-4">Monthly Summary</h2>
      {transactions && transactions.length > 0 ? (
        <Bar data={data} />
      ) : (
        <p className="text-gray-500">No transactions available</p>
      )}
    </div>
  );
};

export default MonthlyChart;
