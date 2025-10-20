import React, { useEffect, useRef } from 'react';
import { Chart, ArcElement, Tooltip, Legend } from 'chart.js';
Chart.register(ArcElement, Tooltip, Legend);

const PieChart = ({ data }) => {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = ref.current.getContext('2d');
    const chart = new Chart(ctx, {
      type: 'pie',
      data: data,
      options: {
        responsive: true,
        plugins: { legend: { display: false } }
      }
    });
    return () => chart.destroy();
  }, [data]);

  return <canvas ref={ref} />;
};

export default PieChart;
