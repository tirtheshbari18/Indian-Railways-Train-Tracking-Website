import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { api } from '../services/api';
import { TrainsBetweenStationsResult, Station } from '../types';
import { INDIAN_RAILWAYS_STATIONS } from '../services/stationCatalog';
import { TableSkeleton } from '../components/common/LoadingSkeleton';
import { EmptyState } from '../components/common/EmptyState';
import {
  Train as TrainIcon,
  Search,
  ArrowRight,
  Clock,
  Compass,
  MapPin,
  Calendar,
  Filter,
  CheckCircle2,
  AlertCircle,
  Radio,
  ArrowUpDown
} from 'lucide-react';

export const TrainsBetweenStationsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const sourceParam = searchParams.get('source') || 'BOR';
  const destParam = searchParams.get('destination') || 'DRD';
  const categoryParam = searchParams.get('category') || 'ALL';
  const dayParam = searchParams.get('day') || 'ALL';

  const [sourceCode, setSourceCode] = useState<string>(sourceParam);
  const [destCode, setDestCode] = useState<string>(destParam);
  const [category, setCategory] = useState<string>(categoryParam);
  const [journeyDay, setJourneyDay] = useState<string>(dayParam);
  const [allowPassThrough, setAllowPassThrough] = useState<boolean>(false);

  const [results, setResults] = useState<TrainsBetweenStationsResult[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [searched, setSearched] = useState<boolean>(false);

  const categories = [
    'ALL',
    'Superfast',
    'Express',
    'Vande Bharat',
    'MEMU',
    'EMU Local',
    'AC Local',
    'Passenger',
    'Special'
  ];

  const daysOfWeek = ['ALL', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  const popularPairs = [
    { src: 'BOR', dst: 'DRD', label: 'Boisar → Dahanu Road (40+ Services)' },
    { src: 'DRD', dst: 'BOR', label: 'Dahanu Road → Boisar (40+ Services, incl. 22954)' },
    { src: 'VR', dst: 'DRD', label: 'Virar → Dahanu Road' },
    { src: 'MMCT', dst: 'ADI', label: 'Mumbai Central → Ahmedabad' },
    { src: 'ADI', dst: 'MMCT', label: 'Ahmedabad → Mumbai Central' },
    { src: 'NDLS', dst: 'CNB', label: 'New Delhi → Kanpur Central' },
    { src: 'NDLS', dst: 'BSB', label: 'New Delhi → Varanasi' }
  ];

  const executeSearch = async (src: string, dst: string, cat: string, day: string, passThrough: boolean) => {
    if (!src.trim() || !dst.trim()) return;
    setLoading(true);
    setSearched(true);
    try {
      const data = await api.trains.betweenStations({
        source_code: src.trim().toUpperCase(),
        destination_code: dst.trim().toUpperCase(),
        category: cat !== 'ALL' ? cat : undefined,
        journey_day: day !== 'ALL' ? day : undefined,
        allow_pass_through: passThrough
      });
      setResults(data);
    } catch (err) {
      console.error('Between stations search error:', err);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    executeSearch(sourceCode, destCode, category, journeyDay, allowPassThrough);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchParams({
      source: sourceCode.trim().toUpperCase(),
      destination: destCode.trim().toUpperCase(),
      category,
      day: journeyDay
    });
    executeSearch(sourceCode, destCode, category, journeyDay, allowPassThrough);
  };

  const handleSwapStations = () => {
    const temp = sourceCode;
    setSourceCode(destCode);
    setDestCode(temp);
    setSearchParams({
      source: destCode.trim().toUpperCase(),
      destination: temp.trim().toUpperCase(),
      category,
      day: journeyDay
    });
    executeSearch(destCode, temp, category, journeyDay, allowPassThrough);
  };

  const format12Hour = (time24?: string) => {
    if (!time24 || time24 === 'Source' || time24 === 'Destination' || time24 === '...') return time24 || '--:--';
    const [hStr, mStr] = time24.split(':');
    const h = parseInt(hStr, 10);
    if (isNaN(h)) return time24;
    const ampm = h >= 12 ? 'PM' : 'AM';
    const h12 = h % 12 || 12;
    return `${h12}:${mStr} ${ampm}`;
  };

  return (
    <div className="space-y-6 pb-16">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <h1 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
          <TrainIcon className="w-6 h-6 text-railway-navy" />
          <span>Trains Between Stations (Stopping Services)</span>
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Search every verified scheduled train that stops at both your departure and arrival stations in chronological order.
        </p>

        {/* Search Form */}
        <form onSubmit={handleSearchSubmit} className="mt-5 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
            {/* Origin */}
            <div className="md:col-span-4">
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Source Station Code
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={sourceCode}
                  onChange={(e) => setSourceCode(e.target.value.toUpperCase())}
                  placeholder="e.g. BOR (Boisar)"
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 font-mono font-bold text-sm uppercase focus:ring-2 focus:ring-railway-navy focus:outline-none"
                  required
                />
                <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              </div>
            </div>

            {/* Swap Button */}
            <div className="md:col-span-1 flex justify-center pb-1">
              <button
                type="button"
                onClick={handleSwapStations}
                title="Swap Departure and Arrival Stations"
                className="p-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl transition-colors border border-slate-200 shadow-sm"
              >
                <ArrowUpDown className="w-4 h-4" />
              </button>
            </div>

            {/* Destination */}
            <div className="md:col-span-4">
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Destination Station Code
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={destCode}
                  onChange={(e) => setDestCode(e.target.value.toUpperCase())}
                  placeholder="e.g. DRD (Dahanu Road)"
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 font-mono font-bold text-sm uppercase focus:ring-2 focus:ring-railway-navy focus:outline-none"
                  required
                />
                <MapPin className="w-4 h-4 text-emerald-600 absolute left-3 top-3" />
              </div>
            </div>

            {/* Submit */}
            <div className="md:col-span-3">
              <button
                type="submit"
                className="w-full py-2.5 px-4 bg-railway-navy hover:bg-railway-blue text-white rounded-xl text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-2"
              >
                <Search className="w-4 h-4" />
                <span>Search Direct Trains</span>
              </button>
            </div>
          </div>

          {/* Precision Filters */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-slate-100 text-xs">
            <div>
              <label className="block font-semibold text-slate-600 mb-1">Train Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-1.5 rounded-lg border border-slate-300 font-medium focus:ring-2 focus:ring-railway-navy focus:outline-none bg-white"
              >
                {categories.map((c) => (
                  <option key={c} value={c}>{c === 'ALL' ? 'All Train Types' : c}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-600 mb-1">Journey Day</label>
              <select
                value={journeyDay}
                onChange={(e) => setJourneyDay(e.target.value)}
                className="w-full px-3 py-1.5 rounded-lg border border-slate-300 font-medium focus:ring-2 focus:ring-railway-navy focus:outline-none bg-white"
              >
                {daysOfWeek.map((d) => (
                  <option key={d} value={d}>{d === 'ALL' ? 'Any Day of Week' : d}</option>
                ))}
              </select>
            </div>

            <div className="flex items-center pt-5">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={allowPassThrough}
                  onChange={(e) => setAllowPassThrough(e.target.checked)}
                  className="rounded border-slate-300 text-railway-navy focus:ring-railway-navy w-4 h-4"
                />
                <span className="text-xs font-semibold text-slate-700">Include Pass-Through Services</span>
              </label>
            </div>
          </div>

          {/* Popular Test Pairs */}
          <div className="pt-2">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">
              Quick Verified Corridors:
            </span>
            <div className="flex flex-wrap gap-2">
              {popularPairs.map((p) => (
                <button
                  key={`${p.src}-${p.dst}`}
                  type="button"
                  onClick={() => {
                    setSourceCode(p.src);
                    setDestCode(p.dst);
                    executeSearch(p.src, p.dst, category, journeyDay, allowPassThrough);
                  }}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors ${
                    sourceCode === p.src && destCode === p.dst
                      ? 'bg-railway-navy text-white font-bold'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        </form>
      </div>

      {/* Results Section */}
      {loading ? (
        <TableSkeleton rows={8} />
      ) : searched && results.length === 0 ? (
        <EmptyState
          title="No Direct Stopping Trains Found"
          description={`No scheduled trains match stopping at both ${sourceCode} and ${destCode} in that direction.`}
          actionText="View Boisar → Dahanu Road (40+ Services)"
          onAction={() => {
            setSourceCode('BOR');
            setDestCode('DRD');
            executeSearch('BOR', 'DRD', 'ALL', 'ALL', false);
          }}
        />
      ) : (
        <div className="space-y-4">
          {/* Results Summary Header */}
          <div className="flex items-center justify-between bg-slate-900 text-white p-4 rounded-xl shadow-sm text-xs">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>
                Found <b>{results.length} verified stopping services</b> between <b>{sourceCode}</b> and <b>{destCode}</b>
              </span>
            </div>
            <div className="text-slate-400 font-mono hidden sm:block">
              Sorted by Departure Time · Verified Against Timetable
            </div>
          </div>

          {/* Train Cards List */}
          <div className="grid grid-cols-1 gap-3">
            {results.map((r) => {
              const categoryColor =
                r.train_category === 'Superfast' ? 'bg-amber-100 text-amber-800 border-amber-200' :
                r.train_category === 'Vande Bharat' ? 'bg-sky-100 text-sky-800 border-sky-200' :
                r.train_category === 'MEMU' ? 'bg-emerald-100 text-emerald-800 border-emerald-200' :
                r.train_category.includes('AC') ? 'bg-purple-100 text-purple-800 border-purple-200' :
                r.train_category.includes('Local') ? 'bg-blue-100 text-blue-800 border-blue-200' :
                'bg-slate-100 text-slate-800 border-slate-200';

              return (
                <div
                  key={`${r.train.train_number}-${r.source_stop.scheduled_departure}`}
                  className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:border-slate-300 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  {/* Left: Train Meta */}
                  <div className="space-y-1.5 md:max-w-xs">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-sm bg-slate-900 text-white px-2 py-0.5 rounded-md">
                        {r.train.train_number}
                      </span>
                      <span className={`text-[11px] px-2 py-0.5 rounded-full font-semibold border ${categoryColor}`}>
                        {r.train_category}
                      </span>
                    </div>
                    <div className="font-bold text-slate-900 text-sm">{r.train.train_name}</div>
                    <div className="text-xs text-slate-500 flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      <span>{r.running_days}</span>
                      <span>·</span>
                      <span>{r.operating_frequency}</span>
                    </div>
                  </div>

                  {/* Center: Journey Timeline */}
                  <div className="flex items-center gap-6 font-mono text-xs bg-slate-50 p-3 rounded-xl border border-slate-100">
                    <div>
                      <div className="text-slate-400 font-sans text-[10px] uppercase font-bold">Departs {sourceCode}</div>
                      <div className="font-extrabold text-slate-900 text-base">{format12Hour(r.source_stop.scheduled_departure)}</div>
                      <div className="text-slate-500 font-sans text-[10px]">
                        {r.source_stop.platform_number || 'PF 1'}
                      </div>
                    </div>

                    <div className="flex flex-col items-center justify-center px-2">
                      <div className="text-[10px] text-slate-500 font-sans font-semibold mb-0.5">{r.duration_formatted}</div>
                      <div className="w-24 h-0.5 bg-slate-300 relative flex items-center justify-center">
                        <div className="w-2 h-2 rounded-full bg-railway-navy absolute"></div>
                      </div>
                      <div className="text-[10px] text-slate-400 font-sans mt-0.5">{r.distance_km} km</div>
                    </div>

                    <div>
                      <div className="text-slate-400 font-sans text-[10px] uppercase font-bold">Arrives {destCode}</div>
                      <div className="font-extrabold text-slate-900 text-base">{format12Hour(r.destination_stop.scheduled_arrival)}</div>
                      <div className="text-slate-500 font-sans text-[10px]">
                        {r.destination_stop.platform_number || 'PF 1'}
                      </div>
                    </div>
                  </div>

                  {/* Right: Actions */}
                  <div className="flex md:flex-col items-center gap-2 shrink-0">
                    <Link
                      to={`/live-status/${r.train.train_number}`}
                      className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-sm"
                    >
                      <Radio className="w-3.5 h-3.5 animate-pulse" />
                      <span>Live Tracker</span>
                    </Link>
                    <Link
                      to={`/train-route?train=${r.train.train_number}`}
                      className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold flex items-center gap-1 transition-colors"
                    >
                      <Compass className="w-3.5 h-3.5" />
                      <span>Route Stops</span>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
