import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";
import { Doughnut } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

function DashboardChart({ acik, kapali }) {
  const data = {
    labels: ["Açık", "Kapalı"],
    datasets: [
      {
        data: [acik, kapali],
        backgroundColor: ["#f59e0b", "#22c55e"]
      }
    ]
  };

  return (
    <div style={{ width: 300 }}>
      <Doughnut data={data} />
    </div>
  );
}

export default DashboardChart;
