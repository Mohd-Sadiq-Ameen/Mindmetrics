import { useState, useEffect } from 'react';
import { test, results } from '../services/api';
import Sidebar from '../components/Sidebar';

export default function InsightsPage() {
  const [domainScores, setDomainScores] = useState({});
  const [personality, setPersonality] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    test.getDomainProgress()
      .then(res => {
        setDomainScores(res.data.scores || {});
        return results.getLatestPersonality();
      })
      .then(res => setPersonality(res.data.big5 || {}))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="flex h-screen items-center justify-center">Loading insights...</div>;

  // Helper for level badge
  const getLevel = (score) => {
    if (score >= 70) return { text: 'High', color: 'text-green-600', bg: 'bg-green-100' };
    if (score >= 40) return { text: 'Medium', color: 'text-yellow-600', bg: 'bg-yellow-100' };
    return { text: 'Low', color: 'text-red-600', bg: 'bg-red-100' };
  };

  // Domain names mapping (for readability)
  const domainNames = {
    logical: 'Logical Reasoning',
    numerical: 'Numerical Ability',
    verbal: 'Verbal Ability',
    spatial: 'Spatial Intelligence',
    memory: 'Working Memory',
    speed: 'Processing Speed',
    abstract: 'Abstract Reasoning',
    attention: 'Attention'
  };

  // Find strengths (top two domains) and weakness (lowest domain)
  const domainEntries = Object.entries(domainScores);
  const sortedDomains = [...domainEntries].sort((a, b) => b[1] - a[1]);
  const topTwo = sortedDomains.slice(0, 2);
  const lowest = sortedDomains[sortedDomains.length - 1];

  // Correlate domains to real‑life benefits (for the improvement message)
  const benefitMap = {
    logical: 'sharper decision‑making, better problem‑solving in work and life',
    numerical: 'handling finances, data analysis, and technical tasks with ease',
    verbal: 'communicating clearly, writing persuasively, understanding complex texts',
    spatial: 'excelling in design, navigation, and hands‑on technical roles',
    memory: 'learning faster, retaining information, multitasking effectively',
    speed: 'working efficiently under deadlines, quick thinking',
    abstract: 'spotting opportunities, innovation, strategic planning',
    attention: 'completing detailed work without errors, staying focused'
  };

  // Generate the personalised positive message
  const generatePersonalisedMessage = () => {
    if (domainEntries.length === 0) return null;

    const strengths = topTwo.map(([key]) => domainNames[key]).join(' and ');
    const lowestDomain = lowest ? domainNames[lowest[0]] : '';
    const lowestBenefit = lowest ? benefitMap[lowest[0]] : 'achieving your goals';

    if (lowest && lowest[1] < 50) {
      return (
        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl p-6 mb-8 border border-indigo-200">
          <p className="text-lg font-semibold text-indigo-800">🧠 Based on your results:</p>
          <p className="text-gray-800 mt-2">
            You’re naturally good at <strong>{strengths}</strong>! 🎉<br />
            Your lowest area is <strong>{lowestDomain}</strong>. By practising the tips below, you can boost this skill.
          </p>
          <p className="text-gray-800 mt-2">
            Improving your <strong>{lowestDomain}</strong> will make you <strong>{lowestBenefit}</strong> – opening new doors at work and in daily life. 🌟
          </p>
          <p className="text-gray-700 mt-3 text-sm italic">✨ Every skill can be strengthened with consistent practice. Start small, and watch yourself grow!</p>
        </div>
      );
    } else {
      return (
        <div className="bg-gradient-to-r from-green-50 to-teal-50 rounded-2xl p-6 mb-8 border border-green-200">
          <p className="text-lg font-semibold text-green-800">🌟 Great work!</p>
          <p className="text-gray-800 mt-2">
            You’re already strong in <strong>{strengths}</strong>. Keep challenging yourself – the improvement tips below can help you turn your good skills into exceptional ones.
          </p>
          <p className="text-gray-700 mt-3 text-sm">💪 Every step you take builds a sharper, more capable you.</p>
        </div>
      );
    }
  };

  const domainDetails = {
    logical: { name: 'Logical Reasoning', description: 'Ability to analyse arguments, follow rules, and solve deductive puzzles.', 
      usage: 'Programming, law, mathematics, strategic planning.', 
      improve: 'Solve Sudoku, logic grid puzzles, play chess.' },
    numerical: { name: 'Numerical Ability', description: 'Comfort with numbers, percentages, and arithmetic.', 
      usage: 'Finance, accounting, data analysis, engineering.', 
      improve: 'Practice mental math, use Khan Academy, play number games.' },
    verbal: { name: 'Verbal Ability', description: 'Understanding words, analogies, and synonyms.', 
      usage: 'Writing, journalism, law, teaching, marketing.', 
      improve: 'Read widely, play word games (Wordle, Scrabble), learn vocabulary.' },
    spatial: { name: 'Spatial Intelligence', description: 'Visualising shapes, rotations, and patterns.', 
      usage: 'Architecture, surgery, piloting, graphic design.', 
      improve: 'Do jigsaw puzzles, play Tetris, practice mental rotation.' },
    memory: { name: 'Working Memory', description: 'Holding and manipulating information short‑term.', 
      usage: 'Research, learning languages, detective work.', 
      improve: 'Use dual n‑back apps, memorise sequences, play memory card games.' },
    speed: { name: 'Processing Speed', description: 'Quickly performing simple tasks under time pressure.', 
      usage: 'Air traffic control, emergency dispatch, fast‑paced jobs.', 
      improve: 'Timed online quizzes, reaction‑based games (e.g., Beat Saber).' },
    abstract: { name: 'Abstract Reasoning', description: 'Seeing patterns in abstract shapes or sequences.', 
      usage: 'Science, philosophy, innovation, R&D.', 
      improve: 'Practice Raven’s Progressive Matrices, pattern puzzles.' },
    attention: { name: 'Attention', description: 'Staying focused and filtering distractions.', 
      usage: 'Quality assurance, proofreading, piloting, monitoring.', 
      improve: 'Meditation, Pomodoro technique, dual n‑back.' }
  };

  const personalityDetails = {
    O: { name: 'Openness', description: 'Curiosity, creativity, willingness to try new things.',
      high: 'Innovative, imaginative, artistic.',
      low: 'Practical, conventional, prefers routine.',
      improveHigh: 'Channel creativity into projects (writing, art, research).', 
      improveLow: 'Try one new activity per week (new cuisine, hobby, book).' },
    C: { name: 'Conscientiousness', description: 'Organisation, discipline, reliability.',
      high: 'Goal‑driven, thorough, dependable.',
      low: 'Spontaneous, flexible, may miss deadlines.',
      improveHigh: 'Use your organisation to lead teams.', 
      improveLow: 'Use checklists, set small daily goals.' },
    E: { name: 'Extraversion', description: 'Sociability, energy, assertiveness.',
      high: 'Outgoing, talkative, enjoys groups.',
      low: 'Reserved, independent, prefers solitude.',
      improveHigh: 'Leverage networking skills.', 
      improveLow: 'Schedule short social interactions to build comfort.' },
    A: { name: 'Agreeableness', description: 'Cooperation, empathy, trust.',
      high: 'Kind, cooperative, good mediator.',
      low: 'Competitive, blunt, may be seen as harsh.',
      improveHigh: 'Use empathy in caregiving roles.', 
      improveLow: 'Practice active listening and perspective‑taking.' },
    N: { name: 'Neuroticism', description: 'Tendency to experience stress and negative emotions.',
      high: 'Anxious, sensitive, worries often.',
      low: 'Calm, emotionally stable, resilient.',
      improveHigh: 'Mindfulness, stress management, therapy if needed.', 
      improveLow: 'Already stable – use it to support others.' }
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1 overflow-y-auto p-6">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-4xl font-bold mb-2">💡 Insights & Personal Growth</h1>
          <p className="text-gray-600 mb-8">Understand your scores – what they mean, how they help you, and how to improve.</p>

          {/* Personalised positive message */}
          {generatePersonalisedMessage()}

          {/* Cognitive Domains */}
          <h2 className="text-2xl font-semibold mb-4">🧠 Cognitive Domains</h2>
          <div className="grid gap-6 mb-12">
            {Object.entries(domainScores).map(([key, score]) => {
              const info = domainDetails[key];
              if (!info) return null;
              const level = getLevel(score);
              return (
                <div key={key} className="bg-white rounded-2xl shadow-md p-6 border-l-8 border-blue-500">
                  <div className="flex justify-between items-start flex-wrap">
                    <div>
                      <h3 className="text-xl font-bold">{info.name}</h3>
                      <p className="text-gray-600 mt-1">{info.description}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold text-blue-600">{score}</div>
                      <span className={`inline-block px-2 py-1 rounded-full text-xs font-semibold ${level.bg} ${level.color} mt-1`}>
                        {level.text}
                      </span>
                    </div>
                  </div>
                  <div className="mt-4 grid md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-semibold">🚀 Useful for:</span> {info.usage}
                    </div>
                    <div>
                      <span className="font-semibold">📚 How to improve:</span> {info.improve}
                    </div>
                  </div>
                  {score < 50 && (
                    <div className="mt-3 p-3 bg-yellow-50 rounded-xl text-yellow-800 text-sm">
                      ⚡ Your score is below average. The improvement tips above will help you grow this skill.
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Personality Traits */}
          <h2 className="text-2xl font-semibold mb-4">🧬 Personality (Big Five)</h2>
          <div className="grid gap-6">
            {Object.entries(personality).map(([trait, score]) => {
              const info = personalityDetails[trait];
              if (!info) return null;
              const level = getLevel(score);
              return (
                <div key={trait} className="bg-white rounded-2xl shadow-md p-6 border-l-8 border-purple-500">
                  <div className="flex justify-between items-start flex-wrap">
                    <div>
                      <h3 className="text-xl font-bold">{info.name}</h3>
                      <p className="text-gray-600 mt-1">{info.description}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold text-purple-600">{score}</div>
                      <span className={`inline-block px-2 py-1 rounded-full text-xs font-semibold ${level.bg} ${level.color} mt-1`}>
                        {level.text}
                      </span>
                    </div>
                  </div>
                  <div className="mt-4 grid md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-semibold">🔹 If high:</span> {info.high}<br />
                      <span className="font-semibold">🔸 If low:</span> {info.low}
                    </div>
                    <div>
                      <span className="font-semibold">📚 Improvement tip:</span> {score >= 70 ? info.improveHigh : info.improveLow}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}