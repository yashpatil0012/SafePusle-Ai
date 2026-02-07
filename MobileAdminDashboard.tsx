import { Home, AlertTriangle, FileText, Activity, User, Settings, Shield, Sparkles, Menu, Bell } from 'lucide-react';

export default function MobileAdminDashboard() {
  const sidebarItems = [
    { icon: Home, label: 'Home', active: true },
    { icon: AlertTriangle, label: 'Alerts', active: false },
    { icon: FileText, label: 'Reports', active: false },
    { icon: Activity, label: 'Devices', active: false },
  ];

  const dashboardCards = [
    {
      icon: User,
      title: 'My Profile',
      description: 'View and edit profile',
      color: 'from-cyan-400 to-blue-500',
      iconBg: 'bg-cyan-400/20',
      iconColor: 'text-cyan-400',
    },
    {
      icon: Settings,
      title: 'Security Settings',
      description: 'Manage security options',
      color: 'from-purple-400 to-pink-500',
      iconBg: 'bg-purple-400/20',
      iconColor: 'text-purple-400',
    },
    {
      icon: Shield,
      title: 'Risk Summary',
      description: 'View security risks',
      color: 'from-orange-400 to-red-500',
      iconBg: 'bg-orange-400/20',
      iconColor: 'text-orange-400',
    },
    {
      icon: Sparkles,
      title: 'AI Recommendations',
      description: 'Smart security tips',
      color: 'from-green-400 to-emerald-500',
      iconBg: 'bg-green-400/20',
      iconColor: 'text-green-400',
    },
  ];

  return (
    <div className="w-full max-w-sm mx-auto bg-slate-900 rounded-3xl shadow-2xl border border-slate-800 overflow-hidden">
      {/* Mobile Status Bar Mockup */}
      <div className="bg-slate-950 px-6 py-3 flex items-center justify-between">
        <span className="text-white text-xs">9:41</span>
        <div className="flex items-center gap-1">
          <div className="w-4 h-3 border border-white rounded-sm" />
          <div className="w-1 h-1 bg-white rounded-full" />
        </div>
      </div>

      <div className="flex h-[680px]">
        {/* Sidebar */}
        <div className="w-20 bg-slate-950 border-r border-slate-800 flex flex-col items-center py-6">
          {/* Logo */}
          <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-xl flex items-center justify-center mb-8 shadow-lg shadow-cyan-500/30">
            <Shield className="w-7 h-7 text-white" />
          </div>

          {/* Nav Items */}
          <div className="flex-1 flex flex-col gap-4">
            {sidebarItems.map((item) => (
              <button
                key={item.label}
                className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
                  item.active
                    ? 'bg-gradient-to-br from-cyan-400 to-blue-500 text-white shadow-lg shadow-cyan-500/30'
                    : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800'
                }`}
              >
                <item.icon className="w-5 h-5" />
              </button>
            ))}
          </div>

          {/* User Avatar */}
          <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center border-2 border-cyan-400">
            <User className="w-5 h-5 text-cyan-400" />
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col">
          {/* Header */}
          <div className="p-6 border-b border-slate-800">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-white text-xl">Dashboard</h1>
                <p className="text-slate-400 text-xs mt-0.5">Welcome back, Admin</p>
              </div>
              <button className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center relative hover:bg-slate-750 transition-colors">
                <Bell className="w-5 h-5 text-slate-400" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-slate-900" />
              </button>
            </div>

            {/* Quick Stats */}
            <div className="bg-gradient-to-r from-cyan-400 to-blue-500 rounded-xl p-4 shadow-lg shadow-cyan-500/20">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-cyan-50 text-xs mb-1">Security Score</p>
                  <p className="text-white text-2xl">87/100</p>
                </div>
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                  <Shield className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          </div>

          {/* Cards Grid */}
          <div className="flex-1 p-6 overflow-auto">
            <div className="grid grid-cols-2 gap-4">
              {dashboardCards.map((card) => (
                <button
                  key={card.title}
                  className="bg-slate-800 rounded-2xl p-4 border border-slate-700 hover:border-cyan-400 hover:shadow-lg hover:shadow-cyan-500/10 transition-all group"
                >
                  <div className={`w-12 h-12 ${card.iconBg} rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                    <card.icon className={`w-6 h-6 ${card.iconColor}`} />
                  </div>
                  <h3 className="text-white text-sm mb-1 text-left">{card.title}</h3>
                  <p className="text-slate-400 text-xs text-left">{card.description}</p>
                </button>
              ))}
            </div>

            {/* Quick Actions */}
            <div className="mt-6">
              <h3 className="text-white text-sm mb-3">Quick Actions</h3>
              <div className="space-y-2">
                <button className="w-full bg-slate-800 hover:bg-slate-750 rounded-xl p-3 flex items-center gap-3 transition-all border border-slate-700 hover:border-cyan-400">
                  <div className="w-8 h-8 bg-red-500/20 rounded-lg flex items-center justify-center">
                    <AlertTriangle className="w-4 h-4 text-red-400" />
                  </div>
                  <div className="flex-1 text-left">
                    <p className="text-white text-xs">View Alerts</p>
                    <p className="text-slate-400 text-xs">3 new threats</p>
                  </div>
                </button>
                <button className="w-full bg-slate-800 hover:bg-slate-750 rounded-xl p-3 flex items-center gap-3 transition-all border border-slate-700 hover:border-cyan-400">
                  <div className="w-8 h-8 bg-green-500/20 rounded-lg flex items-center justify-center">
                    <Activity className="w-4 h-4 text-green-400" />
                  </div>
                  <div className="flex-1 text-left">
                    <p className="text-white text-xs">System Status</p>
                    <p className="text-green-400 text-xs">All systems active</p>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
