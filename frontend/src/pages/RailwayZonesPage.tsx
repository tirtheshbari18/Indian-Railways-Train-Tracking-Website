import React, { useState } from 'react';
import { INDIAN_RAILWAYS_ZONES } from '../services/railwayZonesData';
import { RailwayZone } from '../types';
import { Building2, Compass, MapPin, Search, ArrowRight, ShieldCheck, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';

export const RailwayZonesPage: React.FC = () => {
  const [query, setQuery] = useState('');

  const filteredZones = INDIAN_RAILWAYS_ZONES.filter(z =>
    z.name.toLowerCase().includes(query.toLowerCase()) ||
    z.code.toLowerCase().includes(query.toLowerCase()) ||
    z.headquarters.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="space-y-6 pb-16">
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
            <Building2 className="w-6 h-6 text-railway-navy" />
            <span>Indian Railways Zonal Administrations (All 18 Zones)</span>
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Complete master database of all Indian railway zones, headquarters, operating route kilometers, and constituent divisions.
          </p>
        </div>

        <div className="relative">
          <input
            type="text"
            placeholder="Search Zone by name, code or HQ..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-8 pr-3 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-railway-navy focus:outline-none w-64"
          />
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredZones.map(zone => (
          <div
            key={zone.code}
            className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono font-bold text-sm bg-railway-navy text-white px-2.5 py-1 rounded-lg">
                  {zone.code}
                </span>
                <span className="text-xs text-slate-400 font-medium">Est. {zone.established_year}</span>
              </div>

              <h3 className="font-bold text-slate-900 text-base mb-0.5">{zone.name}</h3>
              <div className="text-xs text-slate-500 mb-3 font-medium">{zone.hindi_name}</div>

              <div className="space-y-1.5 text-xs text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100 mb-4">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Headquarters:</span>
                  <span className="font-bold text-slate-800">{zone.headquarters}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Total Route:</span>
                  <span className="font-bold text-emerald-700">{zone.route_km.toLocaleString()} km</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Total Stations:</span>
                  <span className="font-bold text-slate-800">{zone.total_stations_count}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Active Trains:</span>
                  <span className="font-bold text-blue-700">{zone.total_trains_count}</span>
                </div>
              </div>

              <div>
                <span className="text-[11px] font-bold text-slate-700 block mb-1.5">
                  Constituent Operating Divisions ({zone.divisions.length}):
                </span>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {zone.divisions.map(d => (
                    <span
                      key={d.code}
                      className="text-[11px] px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 border border-slate-200"
                    >
                      {d.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-3 border-t border-slate-100">
              <Link
                to={`/stations?zone=${zone.code}`}
                className="flex-1 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold text-center transition-colors"
              >
                Stations in {zone.code}
              </Link>
              <Link
                to={`/railway-map?zone=${zone.code}`}
                className="py-2 px-3 bg-railway-navy hover:bg-railway-blue text-white rounded-xl text-xs font-semibold transition-colors"
                title="View on Map"
              >
                <Compass className="w-4 h-4" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
