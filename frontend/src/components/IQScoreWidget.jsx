export default function IQScoreWidget({ allCompleted, iqScore }) {
  if (allCompleted && iqScore) {
    return (
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl shadow-md p-6 text-white mb-6">
        <h2 className="text-lg opacity-90">Your IQ Score</h2>
        <p className="text-5xl font-bold">{iqScore}</p>
        <p className="text-sm mt-2">Based on all 8 domain tests.</p>
      </div>
    );
  }
  return (
    <div className="bg-gray-200 rounded-2xl shadow-md p-6 text-center mb-6">
      <p className="text-gray-600">📊 Complete all 8 cognitive tests to unlock your full IQ score.</p>
      <p className="text-sm text-gray-500 mt-1">Logical, Numerical, Verbal, Spatial, Memory, Speed, Abstract, Attention</p>
    </div>
  );
}