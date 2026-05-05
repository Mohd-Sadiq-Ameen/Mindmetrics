import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { test } from '../services/api';
import Sidebar from '../components/Sidebar';
import DomainTestCard from '../components/DomainTestCard';
import IQScoreWidget from '../components/IQScoreWidget';

const DOMAINS = [
  { key: 'logical', name: 'Logical Reasoning', icon: '🧩' },
  { key: 'numerical', name: 'Numerical Ability', icon: '🔢' },
  { key: 'verbal', name: 'Verbal Ability', icon: '📖' },
  { key: 'spatial', name: 'Spatial Intelligence', icon: '🧭' },
  { key: 'memory', name: 'Working Memory', icon: '🧠' },
  { key: 'speed', name: 'Processing Speed', icon: '⚡' },
  { key: 'abstract', name: 'Abstract Reasoning', icon: '🌀' },
  { key: 'attention', name: 'Attention', icon: '🎯' },
];

export default function Dashboard() {
  const [completedDomains, setCompletedDomains] = useState([]);
  const [domainScores, setDomainScores] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    test.getDomainProgress()
      .then(res => {
        setCompletedDomains(res.data.completed || []);
        setDomainScores(res.data.scores || {});
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const allCompleted = DOMAINS.every(d => completedDomains.includes(d.key));

  if (loading) return <div className="flex h-screen justify-center items-center">Loading...</div>;

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1 overflow-y-auto p-6">
        <h1 className="text-3xl font-bold mb-6">Cognitive Dashboard</h1>

        {/* IQ Score Widget */}
        <IQScoreWidget allCompleted={allCompleted} iqScore={null} />

        {/* Domain Tests Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 my-8">
          {DOMAINS.map(domain => (
            <DomainTestCard
              key={domain.key}
              domain={domain}
              completed={completedDomains.includes(domain.key)}
              score={domainScores[domain.key]}
            />
          ))}
        </div>

        {/* Personality Assessment Card */}
        <div className="bg-white rounded-2xl shadow-md p-6 mb-8">
          <h2 className="text-xl font-semibold mb-2">🧬 Personality Assessment</h2>
          <p className="text-gray-600 mb-4">30 questions • Big Five traits</p>
          <Link to="/personality-only" className="inline-block bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700">
            Take Test
          </Link>
        </div>
      </div>
    </div>
  );
}