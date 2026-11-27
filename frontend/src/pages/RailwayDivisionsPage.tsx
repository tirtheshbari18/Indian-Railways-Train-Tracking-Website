import React, { useState } from 'react';
import { INDIAN_RAILWAYS_ZONES } from '../services/railwayZonesData';
import { RailwayDivision } from '../types';
import { MapPin, Search, Building2, Compass, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const RailwayDivisionsPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [selectedZone, setSelectedZone] = useState('ALL');

  // Flatten all divisions with parent zone info
  const allDivisions: (RailwayDivision & { zoneName: string; zoneHQ: string })[] = [];
  INDIAN_RAILWAYS_ZONES.forEach(z => {
    z.divisions.forEach(d => {
      allDivisions.push({
        ...d,
        zoneName: z.name,
        zoneHQ: z.headquarters
      });
    });
  });

  const filtered = allDivisions.filter(d => {
    const matchesQuery =
      d.name.toLowerCase().includes(query.toLowerCase()) ||
      d.code.toLowerCase().includes(query.toLowerCase()) ||
      d.headquarters.toLowerCase().includes(query.toLowerCase());
    const matchesZone = selectedZone === 'ALL' || d.zone_code === selectedZone;
    return matchesQuery && matchesZone;
  });

  const zones = ['ALL', ...INDIAN_RAILWAYS_ZONES.map(z => z.code)];

  return (
    <div className="space-y-6 pb-16">
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
            <MapPin className="w-6 h-6 text-railway-navy" />
            <span>Indian Railways Operating Divisions Directory</span>
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Browse all ~70 administrative railway operating divisions, divisional headquarters, and jurisdictional routes.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <input
              type="text"
              placeholder="Filter by division or HQ..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-8 pr-3 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-railway-navy focus:outline-none w-52"
            />
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
          </div>

          <select
            value={selectedZone}
            onChange={(e) => setSelectedZone(e.target.value)}
            className="px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold focus:ring-2 focus:ring-railway-navy focus:outline-none bg-white font-mono"
          >
            {zones.map(z => (
              <option key={z} value={z}>{z === 'ALL' ? 'All Zones' : `${z} Zone`}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="text-xs font-semibold text-slate-500 px-1">
        Showing <b>{filtered.length}</b> verified railway operating divisions
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(d => (
          <div
            key={d.code}
            className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:border-slate-300 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono font-bold text-xs bg-slate-900 text-white px-2 py-0.5 rounded">
                  {d.code}
                </span>
                <span className="text-[11px] font-semibold text-railway-blue bg-blue-50 px-2 py-0.5 rounded-full border border-blue-200">
                  {d.zone_code} Zone
                </span>
              </div>

              <h3 className="font-bold text-slate-900 text-sm mb-1">{d.name}</h3>
              <div className="text-xs text-slate-500 mb-3">
                Divisional HQ: <span className="font-semibold text-slate-800">{d.headquarters}</span>
              </div>

              <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100 text-[11px] space-y-1 mb-3">
                <div className="flex justify-between">
                  <span className="text-slate-400">Jurisdictional Route:</span>
                  <span className="font-bold text-slate-800 font-mono">{d.route_km} km</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Parent Zone:</span>
                  <span className="font-semibold text-slate-700">{d.zoneName}</span>
                </div>
              </div>

              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                  Key Stations:
                </span>
                <div className="flex flex-wrap gap-1">
                  {d.important_stations.map(st => (
                    <Link
                      key={st}
                      to={`/stations/${st}`}
                      className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold transition-colors"
                    >
                      {st}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-3 mt-3 border-t border-slate-100">
              <Link
                to={`/stations?zone=${d.zone_code}`}
                className="w-full py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>View {d.code} Station Network</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
