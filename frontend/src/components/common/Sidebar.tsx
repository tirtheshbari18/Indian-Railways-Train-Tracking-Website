import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Search,
  Radio,
  Route,
  MapPin,
  Building2,
  CalendarClock,
  GitCompare,
  Map,
  User,
  Shield,
  Server,
  Zap,
  ArrowRightLeft,
  Layers,
  Sparkles,
  Database,
  Activity,
  Split
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const Sidebar: React.FC<{ isOpen?: boolean; onClose?: () => void }> = () => {
  const { user, isAdmin } = useAuth();

  const primaryNavigation = [
    { name: 'Dashboard', to: '/', icon: LayoutDashboard },
    { name: 'Trains Between Stations', to: '/trains-between-stations', icon: ArrowRightLeft, pulse: true },
    { name: 'Live Train Tracker', to: '/live-status', icon: Radio, pulse: true },
    { name: 'Train Search & Directory', to: '/train-search', icon: Search },
    { name: 'All Trains Master', to: '/all-trains', icon: Route },
    { name: 'Train Categories', to: '/train-categories', icon: Layers },
    { name: 'Special & Holiday Trains', to: '/special-trains', icon: Sparkles },
    { name: 'Train Timetable', to: '/timetable', icon: CalendarClock },
  ];

  const infrastructureNavigation = [
    { name: 'National Railway Map', to: '/railway-map', icon: Map },
    { name: 'Station Directory', to: '/stations', icon: MapPin },
    { name: 'Station Live Board', to: '/stations/BOR', icon: Building2 },
    { name: 'Railway Zones (18 Zones)', to: '/railway-zones', icon: Building2 },
    { name: 'Operating Divisions (~70)', to: '/railway-divisions', icon: Split },
    { name: 'Station Distances & Chainage', to: '/railway-distances', icon: Route },
    { name: 'Traffic Operations & Meets', to: '/railway-operations', icon: Activity },
    { name: 'Data Sources & Registry', to: '/data-sources', icon: Database },
  ];

  const userPages = [
    { name: 'Train Comparison', to: '/comparison', icon: GitCompare },
    { name: 'User Profile & Favs', to: '/profile', icon: User },
    ...(isAdmin ? [{ name: 'Admin Dashboard', to: '/admin', icon: Shield, badge: 'STAFF' }] : []),
    { name: 'API & System Health', to: '/system-status', icon: Server },
  ];

  return (
    <aside className="w-64 bg-slate-900 border-r border-slate-800 flex-shrink-0 min-h-[calc(100vh-4rem)] flex flex-col justify-between hidden md:flex">
      <div className="p-4 space-y-6 overflow-y-auto max-h-[calc(100vh-4rem)]">
        {/* Operations & Tracking */}
        <div>
          <div className="px-3 mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Operations & Tracking
          </div>
          <nav className="space-y-1">
            {primaryNavigation.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.name}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
                      isActive
                        ? 'bg-railway-blue text-white shadow-sm'
                        : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                    }`
                  }
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-4 h-4 ${item.pulse ? 'text-emerald-400 animate-pulse' : ''}`} />
                    <span>{item.name}</span>
                  </div>
                  {item.pulse && (
                    <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Stations & Network Infrastructure */}
        <div>
          <div className="px-3 mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Stations & Infrastructure
          </div>
          <nav className="space-y-1">
            {infrastructureNavigation.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.name}
                  to={item.to}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
                      isActive
                        ? 'bg-railway-blue text-white shadow-sm'
                        : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                    }`
                  }
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4 text-slate-400" />
                    <span>{item.name}</span>
                  </div>
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* System & Tools */}
        <div>
          <div className="px-3 mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Analytics & System
          </div>
          <nav className="space-y-1">
            {userPages.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.name}
                  to={item.to}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
                      isActive
                        ? 'bg-railway-blue text-white shadow-sm'
                        : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                    }`
                  }
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4" />
                    <span>{item.name}</span>
                  </div>
                  {item.badge && (
                    <span className="text-[9px] px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30">
                      {item.badge}
                    </span>
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>
      </div>
    </aside>
  );
};
