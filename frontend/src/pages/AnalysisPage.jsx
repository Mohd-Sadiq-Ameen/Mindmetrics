import { useState, useEffect } from 'react';
import { results, test } from '../services/api';
import { Radar, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
} from 'chart.js';
import Sidebar from '../components/Sidebar';

ChartJS.register(
  RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend,
  CategoryScale, LinearScale, BarElement
);

export default function AnalysisPage() {
  const [domainScores, setDomainScores] = useState({});
  const [personality, setPersonality] = useState({});
  const [completedDomains, setCompletedDomains] = useState([]);
  const [loading, setLoading] = useState(true);
  const [iqScore, setIqScore] = useState(null);
  const [percentile, setPercentile] = useState(null);

  useEffect(() => {
    test.getDomainProgress()
      .then(res => {
        setCompletedDomains(res.data.completed || []);
        setDomainScores(res.data.scores || {});
        return results.getLatestIQ();
      })
      .then(res => {
        if (res.data.iq_score) setIqScore(res.data.iq_score);
        if (res.data.percentile) setPercentile(res.data.percentile);
      })
      .catch(err => console.error(err));

    results.getLatestPersonality()
      .then(res => setPersonality(res.data.big5 || {}))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const allDomainsCompleted = completedDomains.length === 8; // 8 total domains

  if (loading) return <div className="flex h-screen items-center justify-center">Loading analysis...</div>;

  const domainNames = {
    logical: 'Logic', numerical: 'Numerical', verbal: 'Verbal', spatial: 'Spatial',
    memory: 'Memory', speed: 'Speed', abstract: 'Abstract', attention: 'Attention'
  };
  const domainLabels = Object.keys(domainScores).map(d => domainNames[d] || d);
  const domainValues = Object.values(domainScores);

  const radarData = {
    labels: domainLabels,
    datasets: [{
      label: 'Your Score',
      data: domainValues,
      backgroundColor: 'rgba(54, 162, 235, 0.2)',
      borderColor: 'rgba(54, 162, 235, 1)',
      borderWidth: 2,
      pointBackgroundColor: 'rgba(54, 162, 235, 1)',
    }]
  };
  const radarOptions = {
    scales: { r: { beginAtZero: true, max: 100, ticks: { stepSize: 20 } } },
    plugins: { legend: { position: 'bottom' } }
  };

  const personalityLabels = Object.keys(personality).map(t => ({ O: 'Openness', C: 'Conscientiousness', E: 'Extraversion', A: 'Agreeableness', N: 'Neuroticism' }[t]));
  const personalityValues = Object.values(personality);
  const barData = {
    labels: personalityLabels,
    datasets: [{
      label: 'Personality Score (0-100)',
      data: personalityValues,
      backgroundColor: 'rgba(153, 102, 255, 0.6)',
      borderColor: 'rgba(153, 102, 255, 1)',
      borderWidth: 1,
    }]
  };
  const barOptions = {
    scales: { y: { beginAtZero: true, max: 100, title: { display: true, text: 'Score' } } },
    plugins: { legend: { position: 'top' } }
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1 overflow-y-auto p-6">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold mb-2">📊 Your Cognitive & Personality Analysis</h1>
          
          {/* IQ Score – only if all domains completed */}
          {allDomainsCompleted && iqScore ? (
            <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-2xl p-4 mb-6 text-white">
              <p className="text-lg font-semibold">Overall IQ Score: {iqScore} (Percentile: {percentile}%)</p>
            </div>
          ) : (
            <div className="bg-gray-200 rounded-2xl p-4 mb-6 text-center">
              <p className="text-gray-700">📊 Complete all 8 cognitive tests to unlock your full IQ score.</p>
              <p className="text-sm text-gray-500 mt-1">Logical, Numerical, Verbal, Spatial, Memory, Speed, Abstract, Attention</p>
            </div>
          )}

          {/* Domain Radar Chart */}
          <div className="bg-white rounded-2xl shadow-md p-6 mb-8">
            <h2 className="text-2xl font-semibold mb-4">🧠 Cognitive Strengths Radar</h2>
            {Object.keys(domainScores).length > 0 ? (
              <div className="h-96">
                <Radar data={radarData} options={radarOptions} />
              </div>
            ) : (
              <p className="text-gray-500">Complete at least one domain test to see your radar.</p>
            )}
          </div>

          {/* Personality Bar Chart */}
          <div className="bg-white rounded-2xl shadow-md p-6 mb-8">
            <h2 className="text-2xl font-semibold mb-4">🧬 Big Five Personality Profile</h2>
            {Object.keys(personality).length > 0 ? (
              <div className="h-80">
                <Bar data={barData} options={barOptions} />
              </div>
            ) : (
              <p className="text-gray-500">Take the personality test to reveal your traits.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}