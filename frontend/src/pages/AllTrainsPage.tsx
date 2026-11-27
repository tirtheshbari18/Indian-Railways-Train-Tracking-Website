import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { Train } from '../types';
import { ALL_VERIFIED_TRAINS } from '../services/comprehensiveTrains';
import { FALLBACK_TRAINS } from '../services/fallbackData';
import { Train as TrainIcon, Search, Filter, Radio, Compass, Calendar, ArrowRight } from 'lucide-react';

export const AllTrainsPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('ALL');
  const [trains, setTrains] = useState<Train[]>([]);
  const [loading, setLoading] = useState(true);

  const categories = [
    'ALL',
    'Vande Bharat',
    'Amrit Bharat',
    'Rajdhani',
    'Shatabdi',
    'Superfast',
    'Express',
    'MEMU',
    'EMU Local',
    'AC Local',
    'Passenger',
    'Special'
  ];

  useEffect(() => {
    // Combine all trains
    const trainMap = new Map<string, Train>();
    ALL_VERIFIED_TRAINS.forEach(t => trainMap.set(t.train_number, t));
    FALLBACK_TRAINS.forEach(t => {
      if (!trainMap.has(t.train_number)) trainMap.set(t.train_number, t);
    });
    let list = Array.from(trainMap.values());

    if (query) {
      const q = query.toLowerCase().trim();
      list = list.filter(t => t.train_number.toLowerCase().includes(q) || t.train_name.toLowerCase().includes(q));
    }
    if (category !== 'ALL') {
      const catNorm = category.toLowerCase().replace(/[\s/_-]+/g, '');
      list = list.filter(t => (t.train_category || '').toLowerCase().replace(/[\s/_-]+/g, '').includes(catNorm));
    }

    setTrains(list);
    setLoading(false);
  }, [query, category]);

  return (
    <div className="space-y-6 pb-16">
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
            <TrainIcon className="w-6 h-6 text-railway-navy" />
            <span>All Indian Railways Train Master Directory</span>
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Complete database of active premier expresses, high-speed Vande Bharats, superfasts, suburban locals, and passenger trains.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <input
              type="text"
              placeholder="Filter by train name or number..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-8 pr-3 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-railway-navy focus:outline-none w-56 font-mono"
            />
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
          </div>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold focus:ring-2 focus:ring-railway-navy focus:outline-none bg-white"
          >
            {categories.map(c => (
              <option key={c} value={c}>{c === 'ALL' ? 'All Categories' : c}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="text-xs font-semibold text-slate-500 px-1">
        Showing <b>{trains.length}</b> verified scheduled trains in directory
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {trains.map(t => (
          <div
            key={t.train_number}
            className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:border-slate-300 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono font-bold text-xs bg-slate-900 text-white px-2 py-0.5 rounded">
                  {t.train_number}
                </span>
                <span className="text-[11px] font-semibold text-slate-600 bg-slate-100 px-2 py-0.5 rounded-full">
                  {t.train_category}
                </span>
              </div>
              <h3 className="font-bold text-slate-900 text-sm mb-1 line-clamp-1">{t.train_name}</h3>
              <div className="text-xs text-slate-500 mb-3 flex items-center gap-1">
                <span className="font-semibold text-slate-700">{t.source_station.name} ({t.source_station.code})</span>
                <ArrowRight className="w-3 h-3 text-slate-400" />
                <span className="font-semibold text-slate-700">{t.destination_station.name} ({t.destination_station.code})</span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-[11px] bg-slate-50 p-2.5 rounded-xl border border-slate-100 mb-4 font-mono">
                <div>
                  <span className="text-slate-400 block font-sans text-[10px]">Departs / Arrives</span>
                  <span className="font-bold text-slate-800">{t.departure_time} → {t.arrival_time}</span>
                </div>
                <div>
                  <span className="text-slate-400 block font-sans text-[10px]">Distance & Speed</span>
                  <span className="font-bold text-slate-800">{t.total_distance_km} km ({t.average_speed_kmh} km/h)</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
              <Link
                to={`/live-status/${t.train_number}`}
                className="flex-1 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-semibold text-center transition-colors"
              >
                Track Live
              </Link>
              <Link
                to={`/train-route?train=${t.train_number}`}
                className="flex-1 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold text-center transition-colors"
              >
                View Route
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
