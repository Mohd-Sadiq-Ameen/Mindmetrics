import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { results } from '../services/api';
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

ChartJS.register(
  RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend,
  CategoryScale, LinearScale, BarElement
);

export default function ResultPage() {
  const { sessionId } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    results.get(sessionId)
      .then(res => {
        setData(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [sessionId]);

  if (loading) return <div className="text-center mt-20">Loading results...</div>;
  if (!data) return <div className="text-center mt-20">No results found.</div>;

  const { iq_score, percentile, big5, domain_scores, insights } = data;
  const domainNames = {
    logical: 'Logical', numerical: 'Numerical', verbal: 'Verbal', spatial: 'Spatial',
    memory: 'Memory', speed: 'Speed', abstract: 'Abstract', attention: 'Attention'
  };

  // Improvement suggestions for low cognitive domain scores (<50)
  const improvementTips = {
    logical: { 
      actions: ['Solve Sudoku', 'Play chess', 'Do logic grid puzzles'], 
      benefits: 'Better decision-making, programming skills, analytical thinking',
      opportunities: 'engineering, law, data science'
    },
    numerical: { 
      actions: ['Practice mental math', 'Use math apps', 'Learn statistics'], 
      benefits: 'Financial management, data analysis, engineering',
      opportunities: 'finance, accounting, research'
    },
    verbal: { 
      actions: ['Read daily', 'Play word games', 'Learn a new language'], 
      benefits: 'Effective communication, writing skills, persuasion',
      opportunities: 'marketing, law, journalism'
    },
    spatial: { 
      actions: ['Jigsaw puzzles', '3D modeling', 'Drawing'], 
      benefits: 'Architecture, engineering, design, navigation',
      opportunities: 'architecture, piloting, surgery'
    },
    memory: { 
      actions: ['Use spaced repetition', 'Play memory games', 'Meditate'], 
      benefits: 'Learning speed, academic performance, multitasking',
      opportunities: 'research, language learning, detective work'
    },
    speed: { 
      actions: ['Timed quizzes', 'Reaction games', 'Typing practice'], 
      benefits: 'Efficiency at work, quick decision-making',
      opportunities: 'air traffic control, emergency response'
    },
    abstract: { 
      actions: ['Pattern recognition puzzles', 'Raven\'s matrices', 'Brain teasers'], 
      benefits: 'Innovation, strategic planning, problem-solving',
      opportunities: 'scientific research, strategy consulting'
    },
    attention: { 
      actions: ['Mindfulness meditation', 'Pomodoro technique', 'Avoid multitasking'], 
      benefits: 'Focus, productivity, error reduction',
      opportunities: 'quality assurance, piloting, proofreading'
    },
  };

  const personalityTips = {
    O: { 
      actions: ['Explore new hobbies', 'Read fiction', 'Attend creative workshops'], 
      benefits: 'Adaptability, innovation, artistic expression',
      opportunities: 'creative industries, research, entrepreneurship'
    },
    C: { 
      actions: ['Use planners', 'Set daily goals', 'Declutter workspace'], 
      benefits: 'Reliability, career advancement, stress reduction',
      opportunities: 'management, project coordination, executive roles'
    },
    E: { 
      actions: ['Join clubs', 'Practice public speaking', 'Network events'], 
      benefits: 'Leadership, teamwork, social opportunities',
      opportunities: 'sales, public relations, team leadership'
    },
    A: { 
      actions: ['Volunteer', 'Practice active listening', 'Collaborate'], 
      benefits: 'Strong relationships, conflict resolution, empathy',
      opportunities: 'healthcare, teaching, counselling'
    },
    N: { 
      actions: ['Mindfulness', 'Regular exercise', 'Therapy/journaling'], 
      benefits: 'Emotional stability, better health, resilience',
      opportunities: 'high‑pressure jobs, leadership, improved well‑being'
    },
  };

  // Helper to get improvement for a domain (only if score < 50)
  const getDomainImprovement = (domain, score) => {
    if (score < 50 && improvementTips[domain]) {
      return improvementTips[domain];
    }
    return null;
  };

  // Helper for personality traits: low for O/C/E/A, high for N
  const getPersonalityImprovement = (trait, score) => {
    if (trait === 'N' && score > 60 && personalityTips.N) return personalityTips.N;
    if (trait !== 'N' && score < 50 && personalityTips[trait]) return personalityTips[trait];
    return null;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 px-4 py-10">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-6">Your Assessment Results</h1>

        {/* IQ Score */}
        {iq_score && (
          <div className="bg-white rounded-2xl shadow-md p-6 mb-6 text-center">
            <h2 className="text-2xl font-semibold mb-2">🧠 IQ Score</h2>
            <p className="text-5xl font-bold text-blue-600">{iq_score}</p>
            <p className="text-gray-600">Percentile: {percentile}%</p>
          </div>
        )}

        {/* Domain Scores Radar (if any) */}
        {domain_scores && Object.keys(domain_scores).length > 0 && (
          <div className="bg-white rounded-2xl shadow-md p-6 mb-6">
            <h2 className="text-2xl font-semibold mb-4">Cognitive Domains</h2>
            <div className="h-80">
              <Radar
                data={{
                  labels: Object.keys(domain_scores).map(d => domainNames[d]),
                  datasets: [{
                    label: 'Your Score',
                    data: Object.values(domain_scores),
                    backgroundColor: 'rgba(54, 162, 235, 0.2)',
                    borderColor: 'rgba(54, 162, 235, 1)',
                    borderWidth: 2,
                  }]
                }}
                options={{ scales: { r: { beginAtZero: true, max: 100 } } }}
              />
            </div>

            {/* Improvement tips for low domain scores */}
            {Object.entries(domain_scores).map(([domain, score]) => {
              const improvement = getDomainImprovement(domain, score);
              if (!improvement) return null;
              return (
                <div key={domain} className="mt-4 p-4 bg-yellow-50 rounded-xl border-l-8 border-yellow-500">
                  <h3 className="font-bold text-lg">📉 Improve your {domainNames[domain]} ({score})</h3>
                  <p className="text-sm mt-1"><strong>🎯 Actions to take:</strong> {improvement.actions.join(', ')}.</p>
                  <p className="text-sm mt-1"><strong>✨ Real‑world benefit:</strong> {improvement.benefits}.</p>
                  <p className="text-sm mt-1"><strong>🚀 Opportunites:</strong> This opens doors in {improvement.opportunities}.</p>
                  <p className="text-xs text-gray-500 mt-2">⭐ Daily practice for 10‑15 minutes can significantly boost your score.</p>
                </div>
              );
            })}
          </div>
        )}

        {/* Personality Scores (if any) */}
        {big5 && Object.keys(big5).length > 0 && (
          <div className="bg-white rounded-2xl shadow-md p-6 mb-6">
            <h2 className="text-2xl font-semibold mb-4">Big Five Personality Profile</h2>
            <div className="h-80">
              <Bar
                data={{
                  labels: ['Openness', 'Conscientiousness', 'Extraversion', 'Agreeableness', 'Neuroticism'],
                  datasets: [{
                    label: 'Score',
                    data: [big5.O, big5.C, big5.E, big5.A, big5.N],
                    backgroundColor: 'rgba(153, 102, 255, 0.6)',
                  }]
                }}
                options={{ scales: { y: { beginAtZero: true, max: 100 } } }}
              />
            </div>

            {/* Personality improvement tips */}
            {Object.entries(big5).map(([trait, score]) => {
              const improvement = getPersonalityImprovement(trait, score);
              if (!improvement) return null;
              const traitName = { O: 'Openness', C: 'Conscientiousness', E: 'Extraversion', A: 'Agreeableness', N: 'Neuroticism' }[trait];
              const level = (trait === 'N' && score > 60) ? 'high' : 'low';
              return (
                <div key={trait} className="mt-4 p-4 bg-purple-50 rounded-xl border-l-8 border-purple-500">
                  <h3 className="font-bold text-lg">📊 {traitName} ({score}) – {level}</h3>
                  <p className="text-sm mt-1"><strong>🎯 How to develop:</strong> {improvement.actions.join(', ')}.</p>
                  <p className="text-sm mt-1"><strong>✨ Benefits:</strong> {improvement.benefits}.</p>
                  <p className="text-sm mt-1"><strong>🚀 Opportunities:</strong> This trait can help you succeed in {improvement.opportunities}.</p>
                </div>
              );
            })}
          </div>
        )}

        {/* Insights & Career Advice */}
        {insights && (
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-6 mb-6">
            <h2 className="text-2xl font-semibold mb-3">📈 Insights & Recommendations</h2>
            {insights.strengths && insights.strengths.length > 0 && (
              <div className="mb-3"><strong>✅ Strengths:</strong> {insights.strengths.join(', ')}</div>
            )}
            {insights.weaknesses && insights.weaknesses.length > 0 && (
              <div className="mb-3"><strong>⚠️ Areas to improve:</strong> {insights.weaknesses.join(', ')}</div>
            )}
            {insights.career_fits && insights.career_fits.length > 0 && (
              <div className="mb-3"><strong>💼 Career fits:</strong> {insights.career_fits.join(', ')}</div>
            )}
            <p><strong>💡 Advice:</strong> {insights.advice || data.advice || 'Keep learning and practicing to grow your skills.'}</p>
          </div>
        )}

        <div className="flex flex-col gap-3">
          <button
            onClick={() => navigate('/analysis')}
            className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
          >
            View Full Analysis & Progress
          </button>
          <button
            onClick={() => navigate('/dashboard')}
            className="w-full bg-gray-600 text-white py-3 rounded-xl font-semibold hover:bg-gray-700 transition"
          >
            ← Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}