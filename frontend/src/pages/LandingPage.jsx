import { Link } from 'react-router-dom';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 text-gray-900">

      {/* NAVBAR */}
      <nav className="backdrop-blur bg-white/80 border-b border-gray-200 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center flex-wrap gap-3">
          <div className="text-2xl font-extrabold tracking-tight text-blue-700">
            🧠 MindMetrics
          </div>
          <div className="flex items-center gap-4">
            <Link to="/about-tests" className="text-gray-600 hover:text-blue-600 transition font-medium">
              What We Test
            </Link>
            <Link to="/login" className="text-gray-600 hover:text-blue-600 transition font-medium">
              Login
            </Link>
            <Link
              to="/register"
              className="bg-blue-600 text-white px-5 py-2.5 rounded-xl font-semibold shadow-md hover:shadow-lg hover:bg-blue-700 transition"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="max-w-7xl mx-auto px-6 py-20 md:py-28 text-center">
        <h1 className="text-5xl md:text-7xl font-extrabold leading-tight tracking-tight mb-6">
          Measure What Matters.
          <br />
          <span className="bg-gradient-to-r from-blue-600 to-indigo-500 text-transparent bg-clip-text">
            Know Your Mind.
          </span>
        </h1>
        <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-10 leading-relaxed">
          A complete cognitive & personality toolkit – 8 intelligence domains, Big Five traits, and actionable insights.
          No fluff, just science‑backed assessments.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link
            to="/register"
            className="bg-blue-600 text-white px-8 py-4 rounded-xl text-lg font-semibold shadow-lg hover:shadow-xl hover:bg-blue-700 transition"
          >
            Start Free Assessment
          </Link>
          <Link
            to="/about-tests"
            className="px-8 py-4 rounded-xl border border-gray-300 text-lg font-semibold hover:bg-gray-100 transition"
          >
            Explore Tests ↓
          </Link>
        </div>
        <div className="mt-10 text-sm text-gray-500">
          🔒 Private • No credit card • 20–30 minutes
        </div>
      </section>

      {/* FEATURE HIGHLIGHTS – COGNITIVE DOMAINS */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-6">
            8 Dimensions of Intelligence
          </h2>
          <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">
            IQ isn’t one number – we break it down into measurable skills.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: "Logical", icon: "🧩", desc: "Patterns & deduction" },
              { name: "Numerical", icon: "🔢", desc: "Numbers & arithmetic" },
              { name: "Verbal", icon: "📖", desc: "Words & analogies" },
              { name: "Spatial", icon: "🧭", desc: "Shapes & rotation" },
              { name: "Memory", icon: "🧠", desc: "Recall & manipulation" },
              { name: "Speed", icon: "⚡", desc: "Quick decisions" },
              { name: "Abstract", icon: "🌀", desc: "Pattern recognition" },
              { name: "Attention", icon: "🎯", desc: "Focus & filtering" }
            ].map(d => (
              <div key={d.name} className="bg-gray-50 rounded-xl p-4 text-center hover:shadow-md transition">
                <div className="text-3xl mb-2">{d.icon}</div>
                <h3 className="font-semibold">{d.name}</h3>
                <p className="text-xs text-gray-500">{d.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PERSONALITY SECTION */}
      <section className="py-16 bg-gradient-to-r from-indigo-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-4">🧬 Personality (Big Five)</h2>
            <p className="text-gray-700 text-lg mb-4">
              Used by psychologists worldwide – measures <strong>Openness, Conscientiousness, Extraversion, Agreeableness, Neuroticism</strong>.
            </p>
            <ul className="space-y-2 text-gray-600">
              <li>✓ Understand your natural work style</li>
              <li>✓ Discover career paths that fit you</li>
              <li>✓ Improve relationships & communication</li>
            </ul>
            <Link to="/about-tests" className="inline-block mt-6 text-blue-600 font-semibold hover:underline">
              Learn about the 5 traits →
            </Link>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
            <div className="text-5xl mb-3">📊</div>
            <p className="font-medium">Your personality radar appears here after the test</p>
            <p className="text-sm text-gray-500 mt-2">Openness, Conscientiousness, Extraversion, Agreeableness, Neuroticism</p>
          </div>
        </div>
      </section>

      {/* WHAT YOU GET */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12">
            What You’ll Receive
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition">
              <div className="text-4xl mb-3">📈</div>
              <h3 className="text-xl font-semibold mb-2">Radar Chart</h3>
              <p className="text-gray-600">See your 8 strengths at a glance – compare across domains.</p>
            </div>
            <div className="text-center p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition">
              <div className="text-4xl mb-3">💡</div>
              <h3 className="text-xl font-semibold mb-2">Actionable Advice</h3>
              <p className="text-gray-600">Personalised tips to improve weak areas</p>
            </div>
            <div className="text-center p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition">
              <div className="text-4xl mb-3">🏆</div>
              <h3 className="text-xl font-semibold mb-2">Leaderboard</h3>
              <p className="text-gray-600">Compare anonymously with others</p>
            </div>
            <div className="text-center p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition">
              <div className="text-4xl mb-3">🧬</div>
              <h3 className="text-xl font-semibold mb-2">Big Five Profile</h3>
              <p className="text-gray-600">Career fit, relationship style & risk analysis</p>
            </div>
            <div className="text-center p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition">
              <div className="text-4xl mb-3">📋</div>
              <h3 className="text-xl font-semibold mb-2">Domain Scores</h3>
              <p className="text-gray-600">Breakdown of each intelligence type</p>
            </div>
            <div className="text-center p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition">
              <div className="text-4xl mb-3">🔄</div>
              <h3 className="text-xl font-semibold mb-2">Progress Tracking</h3>
              <p className="text-gray-600">Retake tests and see improvement</p>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS (simplified) */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12">
            How It Works
          </h2>
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              ["1", "🆓", "Create Account", "Free, email & age only"],
              ["2", "🧩", "Take Any Domain Test", "Logical, Numerical, etc. – each ~5 min"],
              ["3", "🧬", "Optional Personality Test", "30 questions, Big Five"],
              ["4", "📊", "Unlock IQ & Insights", "Complete all 8 domains for full IQ"]
            ].map(step => (
              <div key={step[0]} className="relative">
                <div className="w-12 h-12 mx-auto mb-3 flex items-center justify-center rounded-full bg-blue-600 text-white text-lg font-bold">
                  {step[0]}
                </div>
                <div className="text-2xl mb-1">{step[2]}</div>
                <p className="text-gray-500 text-sm">{step[3]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-4xl font-bold mb-4">Ready to understand yourself better?</h2>
          <p className="text-xl mb-8 opacity-90">Join thousands who have discovered their cognitive and personality edge.</p>
          <Link
            to="/register"
            className="bg-white text-blue-700 px-8 py-4 rounded-xl text-lg font-semibold shadow-lg hover:shadow-xl transition"
          >
            Start Your Journey – Free
          </Link>
          <p className="text-sm mt-6 opacity-75">No credit card • 20‑30 minutes • Cancel anytime</p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-gray-400 py-10">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p>© 2025 MindMetrics – Cognitive & Personality Assessment</p>
          <p className="text-sm mt-2">For self‑improvement only. Not a clinical diagnostic tool.</p>
        </div>
      </footer>
    </div>
  );
}