import Sidebar from '../components/Sidebar';

export default function TrainingPage() {
  const domainTraining = {
    logical: {
      name: 'Logical Reasoning',
      exercises: [
        { name: 'Sudoku', link: 'https://www.websudoku.com/', description: 'Daily puzzles from easy to extreme' },
        { name: 'Logic Grid Puzzles', link: 'https://www.brainzilla.com/logic/logic-grid/', description: 'Solve deductive reasoning challenges' },
        { name: 'Chess', link: 'https://www.chess.com/', description: 'Strategy game that sharpens planning' }
      ]
    },
    numerical: {
      name: 'Numerical Ability',
      exercises: [
        { name: 'Khan Academy Math', link: 'https://www.khanacademy.org/math', description: 'Free arithmetic & algebra practice' },
        { name: 'Number Games (2048)', link: 'https://play2048.co/', description: 'Fun number‑merging puzzle' },
        { name: 'Mental Math', link: 'https://www.mental-math-trainer.com/', description: 'Timed arithmetic drills' }
      ]
    },
    verbal: {
      name: 'Verbal Ability',
      exercises: [
        { name: 'Wordle', link: 'https://www.nytimes.com/games/wordle', description: 'Daily vocabulary puzzle' },
        { name: 'Scrabble', link: 'https://playscrabble.com/', description: 'Online word building' },
        { name: 'Vocabulary.com', link: 'https://www.vocabulary.com/', description: 'Adaptive word learning' }
      ]
    },
    spatial: {
      name: 'Spatial Intelligence',
      exercises: [
        { name: 'Tetris', link: 'https://tetris.com/play-tetris', description: 'Shape rotation & placement' },
        { name: 'Jigsaw Puzzles', link: 'https://www.jigsawplanet.com/', description: 'Mental rotation practice' },
        { name: 'Bloxorz', link: 'https://www.coolmathgames.com/0-bloxorz', description: '3D block puzzle' }
      ]
    },
    memory: {
      name: 'Working Memory',
      exercises: [
        { name: 'Dual N‑Back (Brain Workshop)', link: 'https://brainworkshop.sourceforge.net/', description: 'Downloadable app proven to improve working memory' },
        { name: 'Memory Matrix', link: 'https://www.memory-improvement-tips.com/memory-matrix-game', description: 'Recall flashing patterns' },
        { name: 'Number Memorisation', link: 'https://humanbenchmark.com/tests/memory', description: 'Sequence recall test' }
      ]
    },
    speed: {
      name: 'Processing Speed',
      exercises: [
        { name: 'Human Benchmark Reaction Time', link: 'https://humanbenchmark.com/tests/reactiontime', description: 'Measure & train reaction speed' },
        { name: 'Beat Saber (VR)', link: 'https://www.beatsaber.com/', description: 'Immersive rhythm game' },
        { name: 'Quick Maths', link: 'https://quickmath.com/', description: 'Timed arithmetic challenges' }
      ]
    },
    abstract: {
      name: 'Abstract Reasoning',
      exercises: [
        { name: 'Raven’s Matrices (Practice)', link: 'https://www.123test.com/raven-advanced-progressive-matrices/', description: 'Pattern completion puzzles' },
        { name: 'Brilliant.org', link: 'https://brilliant.org/', description: 'Logic & pattern courses' },
        { name: 'Puzzle Prime', link: 'https://puzzleprime.com/', description: 'Abstract reasoning games' }
      ]
    },
    attention: {
      name: 'Attention',
      exercises: [
        { name: 'Dual N‑Back', link: 'https://brainscale.net/', description: 'Also trains selective attention' },
        { name: 'Mindfulness Meditation (see below)', link: '#', description: 'Guided audio on this page' },
        { name: 'Pomodoro Timer', link: 'https://pomofocus.io/', description: 'Build focus in 25‑minute blocks' }
      ]
    }
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1 overflow-y-auto p-6">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold mb-2">🎯 Training & Growth</h1>
          <p className="text-gray-600 mb-8">
            Strengthen your cognitive skills with these science‑backed exercises and mindfulness tools.
          </p>

          {/* Mindfulness / Attention Section */}
          <div className="bg-gradient-to-r from-teal-50 to-cyan-50 rounded-2xl p-6 mb-12 shadow-md">
            <h2 className="text-2xl font-semibold mb-3 flex items-center gap-2">
              🧘 Attention & Focus – Guided Meditation
            </h2>
            <p className="text-gray-700 mb-4">
              Research shows that mindfulness meditation improves sustained attention and cognitive control.
            </p>
            <div className="flex items-center gap-4 flex-wrap">
              <a
                href="https://www.youtube.com/watch?v=inpok4MKVLM"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-teal-600 text-white rounded-xl hover:bg-teal-700 transition inline-block"
              >
                🎧 Listen to Guided Meditation
              </a>
              <p className="text-sm text-gray-500">
                Simple breath focus – inhale, exhale, count 1 to 10, repeat.
              </p>
            </div>
            <p className="mt-3 text-xs text-gray-500">
              *For full experience, you can download free meditation apps like{' '}
              <a href="https://www.youtube.com/watch?v=inpok4MKVLM" target="_blank" rel="noreferrer" className="underline">
                Listen on YouTube
              </a>
            </p>
          </div>

          {/* Domain‑Specific Training Cards */}
          <h2 className="text-2xl font-semibold mb-4">🧠 Strengthen Your Cognitive Domains</h2>
          <div className="grid gap-6">
            {Object.entries(domainTraining).map(([key, info]) => (
              <div key={key} className="bg-white rounded-2xl shadow-md p-6 border-l-8 border-blue-500">
                <h3 className="text-xl font-bold mb-3">{info.name}</h3>
                <div className="grid md:grid-cols-3 gap-4">
                  {info.exercises.map((ex, idx) => (
                    <a
                      key={idx}
                      href={ex.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block p-3 border rounded-xl hover:bg-blue-50 transition group"
                    >
                      <div className="font-semibold text-blue-700 group-hover:underline">{ex.name}</div>
                      <div className="text-sm text-gray-600">{ex.description}</div>
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Additional Tips */}
          <div className="mt-12 bg-gray-50 rounded-2xl p-6 text-center">
            <p className="text-gray-600">
              💡 Consistency matters more than intensity. Train 10–15 minutes daily for best results.
            </p>
            <p className="text-xs text-gray-400 mt-2">
              *External links open in a new tab. Some resources are free, others may have premium options.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}