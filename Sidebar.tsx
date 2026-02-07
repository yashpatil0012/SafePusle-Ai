import { NavLink } from 'react-router-dom';
import { Home, AlertTriangle, FileText, Activity, Shield } from 'lucide-react';

export default function Sidebar() {
  const navItems = [
    { path: '/dashboard', icon: Home, label: 'Home' },
    { path: '/alerts', icon: AlertTriangle, label: 'Alerts' },
    { path: '/reports', icon: FileText, label: 'Reports' },
    { path: '/ai-recommendations', icon: Activity, label: 'Devices' },
  ];

  return (
    <div className="w-64 bg-slate-800 border-r border-slate-700 flex flex-col">
      <div className="p-6 border-b border-slate-700">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-cyan-500 rounded-xl flex items-center justify-center">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-white text-xl">SafePulse</h1>
        </div>
      </div>

      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {navItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-cyan-500 text-white'
                      : 'text-slate-300 hover:bg-slate-700'
                  }`
                }
              >
                <item.icon className="w-5 h-5" />
                <span>{item.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="p-4 border-t border-slate-700">
        <div className="bg-slate-700 rounded-lg p-4">
          <p className="text-slate-300 text-sm mb-2">Live Monitoring</p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-green-400 text-sm">Active</span>
          </div>
        </div>
      </div>
    </div>
  );
}
