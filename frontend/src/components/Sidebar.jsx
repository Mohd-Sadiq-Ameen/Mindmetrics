import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Sidebar() {
  const { logout } = useAuth();
  const location = useLocation();

 const navItems = [
  { name: 'Dashboard', path: '/dashboard', icon: '📊' },
  { name: 'Analysis', path: '/analysis', icon: '📈' },
  { name: 'Insights', path: '/insights', icon: '💡' },
  { name: 'Training', path: '/training', icon: '🎯' },   // new
  { name: 'About Tests', path: '/about-tests', icon: '❓' },
];

  const isActive = (path) => location.pathname === path;

  return (
    <div className="w-64 bg-white shadow-lg flex flex-col">
      <div className="p-5 border-b">
        <h1 className="text-2xl font-bold text-blue-600">MindMetrics</h1>
      </div>
      <nav className="flex-1 p-4 space-y-2">
        {navItems.map(item => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition ${
              isActive(item.path) ? 'bg-blue-50 text-blue-700' : 'hover:bg-gray-100'
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            <span>{item.name}</span>
          </Link>
        ))}
      </nav>
      <div className="p-4 border-t">
        <button onClick={logout} className="flex items-center gap-3 text-red-600 hover:bg-red-50 w-full px-4 py-2 rounded-xl transition">
          Logout
        </button>
      </div>
    </div>
  );
}