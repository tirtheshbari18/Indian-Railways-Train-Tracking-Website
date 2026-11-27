import React, { useState } from 'react';
import { RAILWAY_SECTIONS, getSectionDistance } from '../services/railwayDistances';
import { RailwaySection } from '../types';
import { Route, Search, Compass, MapPin, Zap, ArrowRight, Gauge, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export const RailwayDistancesPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [selectedZone, setSelectedZone] = useState('ALL');

  // Interactive station distance calculator
  const [calcFrom, setCalcFrom] = useState('BOR');
  const [calcTo, setCalcTo] = useState('DRD');
  const [calculatedDistance, setCalculatedDistance] = useState<number | null>(21.0);

  const filteredSections = RAILWAY_SECTIONS.filter(s => {
    const q = query.toLowerCase().trim();
    const matchesQuery =
      s.section_name.toLowerCase().includes(q) ||
      s.from_station_code.toLowerCase().includes(q) ||
      s.to_station_code.toLowerCase().includes(q) ||
      s.from_station_name.toLowerCase().includes(q) ||
      s.to_station_name.toLowerCase().includes(q);
    const matchesZone = selectedZone === 'ALL' || s.zone === selectedZone;
    return matchesQuery && matchesZone;
  });

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!calcFrom || !calcTo) return;
    const direct = getSectionDistance(calcFrom, calcTo);
    if (direct !== null) {
      setCalculatedDistance(direct);
    } else {
      // Find on western corridor by matching cumulative
      const secFrom = RAILWAY_SECTIONS.find(s => s.to_station_code === calcFrom.toUpperCase() || s.from_station_code === calcFrom.toUpperCase());
      const secTo = RAILWAY_SECTIONS.find(s => s.to_station_code === calcTo.toUpperCase() || s.from_station_code === calcTo.toUpperCase());
      if (secFrom && secTo && secFrom.cumulative_distance_km && secTo.cumulative_distance_km) {
        setCalculatedDistance(Math.abs(secTo.cumulative_distance_km - secFrom.cumulative_distance_km));
      } else {
        setCalculatedDistance(null);
      }
    }
  };

  return (
    <div className="space-y-6 pb-16">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
            <Route className="w-6 h-6 text-railway-navy" />
            <span>Station-to-Station Railway Distances & Chainage</span>
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Official Indian Railways consecutive track chainage in actual track kilometres (not straight-line GPS distance).
          </p>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="text"
            placeholder="Search Station or Section..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="px-3 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-railway-navy focus:outline-none w-52"
          />
          <select
            value={selectedZone}
            onChange={(e) => setSelectedZone(e.target.value)}
            className="px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold focus:ring-2 focus:ring-railway-navy focus:outline-none bg-white font-mono"
          >
            <option value="ALL">All Zones</option>
            <option value="WR">Western Railway (WR)</option>
            <option value="NR">Northern Railway (NR)</option>
            <option value="NCR">North Central (NCR)</option>
          </select>
        </div>
      </div>

      {/* Interactive Railway Chainage Calculator Box */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white p-6 rounded-2xl shadow-sm">
        <h2 className="text-base font-bold text-white mb-1 flex items-center gap-2">
          <Gauge className="w-5 h-5 text-amber-400" />
          <span>Consecutive Railway Track Distance Calculator</span>
        </h2>
        <p className="text-xs text-slate-300 mb-4">
          Calculate verified railway track distance based on published Indian Railways chainage tables.
        </p>

        <form onSubmit={handleCalculate} className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
          <div className="sm:col-span-4">
            <label className="block text-[11px] font-bold text-slate-300 mb-1">From Station Code</label>
            <input
              type="text"
              value={calcFrom}
              onChange={(e) => setCalcFrom(e.target.value.toUpperCase())}
              placeholder="e.g. BOR"
              className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white font-mono font-bold text-sm focus:ring-2 focus:ring-amber-400 focus:outline-none uppercase"
            />
          </div>

          <div className="sm:col-span-4">
            <label className="block text-[11px] font-bold text-slate-300 mb-1">To Station Code</label>
            <input
              type="text"
              value={calcTo}
              onChange={(e) => setCalcTo(e.target.value.toUpperCase())}
              placeholder="e.g. DRD"
              className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white font-mono font-bold text-sm focus:ring-2 focus:ring-amber-400 focus:outline-none uppercase"
            />
          </div>

          <div className="sm:col-span-4">
            <button
              type="submit"
              className="w-full py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-xl text-xs transition-colors shadow-sm"
            >
              Calculate Official Track km
            </button>
          </div>
        </form>

        {calculatedDistance !== null && (
          <div className="mt-4 p-3 bg-slate-800/80 rounded-xl border border-slate-700 flex items-center justify-between text-xs font-mono">
            <div>
              <span className="text-slate-400 font-sans">Official Railway Distance:</span>{' '}
              <b className="text-white font-sans">{calcFrom}</b> → <b className="text-white font-sans">{calcTo}</b>
            </div>
            <div className="text-amber-400 text-base font-extrabold">{calculatedDistance} km</div>
          </div>
        )}
      </div>

      {/* Sections Table */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <h3 className="font-bold text-slate-900 text-sm">
            Verified Railway Section Chainage Master ({filteredSections.length} Sections)
          </h3>
          <span className="text-xs text-slate-500 font-medium">Standard 1676 mm Broad Gauge</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
              <tr>
                <th className="px-4 py-3">Section ID</th>
                <th className="px-4 py-3">From Station</th>
                <th className="px-4 py-3">To Station</th>
                <th className="px-4 py-3">Track km</th>
                <th className="px-4 py-3">Cumulative km</th>
                <th className="px-4 py-3">Tracks & Line Type</th>
                <th className="px-4 py-3">Electrification</th>
                <th className="px-4 py-3">Max Speed</th>
                <th className="px-4 py-3">Zone / Div</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredSections.map(sec => (
                <tr key={sec.section_id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-3 font-mono font-bold text-slate-900">{sec.section_id}</td>
                  <td className="px-4 py-3">
                    <span className="font-mono font-bold text-slate-900 mr-1">{sec.from_station_code}</span>
                    <span className="text-slate-500">({sec.from_station_name})</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="font-mono font-bold text-slate-900 mr-1">{sec.to_station_code}</span>
                    <span className="text-slate-500">({sec.to_station_name})</span>
                  </td>
                  <td className="px-4 py-3 font-mono font-bold text-amber-600">{sec.distance_km} km</td>
                  <td className="px-4 py-3 font-mono font-bold text-slate-800">{sec.cumulative_distance_km} km</td>
                  <td className="px-4 py-3">
                    <span className="font-semibold text-slate-800">{sec.line_type}</span>
                    <span className="text-slate-400 block text-[10px]">({sec.tracks_count} Tracks)</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                      {sec.electrification_status}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-mono font-bold text-slate-800">{sec.speed_restriction_kmh} km/h</td>
                  <td className="px-4 py-3 font-mono text-slate-600">{sec.zone} / {sec.division}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
