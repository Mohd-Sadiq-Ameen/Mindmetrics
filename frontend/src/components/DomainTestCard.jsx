import { Link } from 'react-router-dom';

export default function DomainTestCard({ domain, completed, score }) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-5 hover:shadow-lg transition">
      <div className="flex items-center justify-between mb-3">
        <span className="text-3xl">{domain.icon}</span>
        {completed && <span className="text-green-600 text-sm">✓ Completed</span>}
      </div>
      <h3 className="text-lg font-semibold">{domain.name}</h3>
      {completed && score !== undefined && (
        <p className="text-sm text-gray-600 mt-1">Score: {score}</p>
      )}
      <Link
        to={`/domain-test/${domain.key}`}
        className="mt-4 inline-block bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700"
      >
        {completed ? 'Retake' : 'Start Test'}
      </Link>
    </div>
  );
}