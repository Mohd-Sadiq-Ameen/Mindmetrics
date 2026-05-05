import { Radar } from 'react-chartjs-2';
import { Chart as ChartJS, RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend } from 'chart.js';

ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

export default function AnalyticsWidget({ domainScores, completedDomains }) {
  const domainNames = {
    logical: 'Logic',
    numerical: 'Numerical',
    verbal: 'Verbal',
    spatial: 'Spatial',
    memory: 'Memory',
    speed: 'Speed',
    abstract: 'Abstract',
    attention: 'Attention',
  };

  const labels = Object.keys(domainScores).map(d => domainNames[d] || d);
  const scores = Object.values(domainScores);

  if (completedDomains.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-md p-6 text-center text-gray-500">
        Complete at least one domain test to see analytics.
      </div>
    );
  }

  const data = {
    labels,
    datasets: [{
      label: 'Your Scores',
      data: scores,
      backgroundColor: 'rgba(54, 162, 235, 0.2)',
      borderColor: 'rgba(54, 162, 235, 1)',
      borderWidth: 2,
    }],
  };

  const options = {
    scales: { r: { beginAtZero: true, max: 100, ticks: { stepSize: 20 } } },
    plugins: { legend: { position: 'bottom' } },
  };

  return (
    <div className="bg-white rounded-2xl shadow-md p-6">
      <h2 className="text-xl font-semibold mb-4">📈 Cognitive Profile</h2>
      <div className="h-80">
        <Radar data={data} options={options} />
      </div>
    </div>
  );
}