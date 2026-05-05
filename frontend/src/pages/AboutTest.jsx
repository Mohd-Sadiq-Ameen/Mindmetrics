import Sidebar from '../components/Sidebar';

export default function AboutTests() {
  const domains = [
    { name: '🧩 Logical Reasoning', what: 'Ability to think in patterns, follow rules, and solve problems step‑by‑step.', example: '"If all cats are mammals and some mammals are furry, are all cats furry?" → Yes' },
    { name: '🔢 Numerical Ability', what: 'Comfort with numbers, percentages, and basic arithmetic.', example: 'A shirt costs $25 after a 20% discount – original price? → $31.25' },
    { name: '📖 Verbal Ability', what: 'Understanding words, analogies, and synonyms.', example: '“Ephemeral” means short‑lived – similar to “brief”.' },
    { name: '🧭 Spatial Intelligence', what: 'Visualising shapes, rotations, and patterns in 2D or 3D.', example: 'Mentally rotating a cube or completing a jigsaw puzzle.' },
    { name: '🧠 Working Memory', what: 'Holding and manipulating information in your mind for a short time.', example: 'Remembering a phone number while dialling it.' },
    { name: '⚡ Processing Speed', what: 'How quickly you can perform simple tasks under time pressure.', example: 'Quick mental maths or spotting differences in images.' },
    { name: '🌀 Abstract Reasoning', what: 'Seeing patterns in abstract shapes or sequences.', example: 'Finding the next figure in a series of changing shapes.' },
    { name: '🎯 Attention', what: 'Staying focused on a task and filtering distractions.', example: 'Counting how many “F”s appear in a sentence.' }
  ];

  const personalityTraits = [
    { name: 'Openness', icon: '🎨', desc: 'Curiosity, creativity, and love for new experiences.', high: 'Innovative, imaginative', low: 'Practical, routine‑focused' },
    { name: 'Conscientiousness', icon: '📋', desc: 'Organisation, discipline, and reliability.', high: 'Goal‑driven, thorough', low: 'Spontaneous, flexible' },
    { name: 'Extraversion', icon: '🗣️', desc: 'Sociability, energy, and assertiveness.', high: 'Outgoing, talkative', low: 'Reserved, independent' },
    { name: 'Agreeableness', icon: '🤝', desc: 'Cooperation, empathy, and trust.', high: 'Kind, harmonious', low: 'Competitive, blunt' },
    { name: 'Neuroticism', icon: '😰', desc: 'Tendency toward stress and emotional ups and downs.', high: 'Anxious, sensitive', low: 'Calm, emotionally stable' }
  ];

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1 overflow-y-auto p-6">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-4xl font-bold mb-2">What You’ll Measure</h1>
          <p className="text-gray-600 mb-8 text-lg">Understand your cognitive strengths and personality – <strong>no psychology degree needed</strong>.</p>

          {/* Cognitive Domains */}
          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">🧠 Cognitive Intelligence (IQ)</h2>
            <p className="text-gray-700 mb-4">IQ isn’t one single number – it’s a combination of several abilities. We test <strong>8 core domains</strong> that together give a complete picture of your thinking style.</p>
            <div className="grid md:grid-cols-2 gap-4">
              {domains.map(d => (
                <div key={d.name} className="bg-white rounded-xl shadow-sm p-4 border border-gray-100 hover:shadow-md transition">
                  <h3 className="font-bold text-lg mb-1">{d.name}</h3>
                  <p className="text-gray-600 text-sm mb-2">{d.what}</p>
                  <p className="text-xs text-gray-500 italic">✨ Example: {d.example}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Personality */}
          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">🧬 Personality (Big Five)</h2>
            <p className="text-gray-700 mb-4">Your personality isn’t good or bad – it’s about <strong>how you naturally think, feel, and act</strong>. The Big Five model is used by psychologists worldwide because it reliably predicts career fit, relationships, and stress management.</p>
            <div className="grid md:grid-cols-2 gap-4">
              {personalityTraits.map(t => (
                <div key={t.name} className="bg-white rounded-xl shadow-sm p-4 border border-gray-100">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-2xl">{t.icon}</span>
                    <h3 className="font-bold text-lg">{t.name}</h3>
                  </div>
                  <p className="text-gray-600 text-sm mb-2">{t.desc}</p>
                  <div className="flex justify-between text-xs text-gray-500 border-t pt-2 mt-1">
                    <span>⬆ High: {t.high}</span>
                    <span>⬇ Low: {t.low}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Why it matters */}
          <section className="bg-blue-50 rounded-2xl p-6 mb-8">
            <h2 className="text-xl font-bold mb-3">Why take these tests?</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>✅ <strong>Know your strengths</strong> – leverage them in work, study, and life.</li>
              <li>✅ <strong>Spot blind spots</strong> – improve areas that hold you back.</li>
              <li>✅ <strong>Career direction</strong> – see which roles fit your profile.</li>
              <li>✅ <strong>Relationship insights</strong> – understand your communication style.</li>
              <li>✅ <strong>Personal growth</strong> – track changes over time.</li>
            </ul>
            <p className="mt-4 text-sm text-gray-600 italic">*These tests are designed for self‑improvement, not clinical diagnosis.</p>
          </section>

          <div className="text-center">
            <a href="/dashboard" className="inline-block bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition">Go to Dashboard → Take Tests</a>
          </div>
        </div>
      </div>
    </div>
  );
}