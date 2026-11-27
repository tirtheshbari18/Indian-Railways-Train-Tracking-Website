import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../services/api';
import { NetworkMapData } from '../types';
import { RailwayMap } from '../components/map/RailwayMap';
import { TableSkeleton } from '../components/common/LoadingSkeleton';
import { Map, Layers, Radio, Compass, Search, MapPin, Zap } from 'lucide-react';

export const RailwayMapPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const stationParam = searchParams.get('station');

  const [mapData, setMapData] = useState<NetworkMapData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchStation, setSearchStation] = useState<string>(stationParam || '');

  const popularStations = [
    { code: 'BOR', name: 'Boisar (Tarapur Hub)' },
    { code: 'DRD', name: 'Dahanu Road (WR Terminal)' },
    { code: 'PLG', name: 'Palghar (District HQ)' },
    { code: 'VR', name: 'Virar (Suburban Terminal)' },
    { code: 'BVI', name: 'Borivali' },
    { code: 'MMCT', name: 'Mumbai Central' },
    { code: 'ST', name: 'Surat' },
    { code: 'BRC', name: 'Vadodara Junction' },
    { code: 'ADI', name: 'Ahmedabad Junction' },
    { code: 'NDLS', name: 'New Delhi' },
    { code: 'CNB', name: 'Kanpur Central' },
    { code: 'BSB', name: 'Varanasi Junction' }
  ];

  useEffect(() => {
    const fetchMap = async () => {
      setLoading(true);
      try {
        const data = await api.map.getNetwork();
        setMapData(data);
      } catch (err) {
        console.error("Map fetch error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchMap();
  }, []);

  return (
    <div className="space-y-6 pb-16">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
            <Map className="w-6 h-6 text-railway-navy" />
            <span>Interactive National Indian Railways Map</span>
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Complete railway network map of India featuring authentic track geometry, zones, divisions, electrification, and live telemetry radar.
          </p>
        </div>

        {/* Quick Station Search */}
        <div className="flex items-center gap-2 max-w-sm w-full">
          <div className="relative w-full">
            <input
              type="text"
              placeholder="Focus Station Code or Name (e.g. BOR, Boisar)..."
              value={searchStation}
              onChange={(e) => setSearchStation(e.target.value)}
              className="w-full pl-8 pr-3 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-railway-navy focus:outline-none uppercase font-mono"
            />
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
          </div>
          {searchStation && (
            <button
              onClick={() => setSearchStation('')}
              className="px-2.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl text-xs font-semibold"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {loading ? (
        <TableSkeleton rows={12} />
      ) : !mapData ? (
        <div className="p-8 text-center text-slate-500">Could not load railway map data.</div>
      ) : (
        <div className="space-y-4">
          <RailwayMap
            data={mapData}
            height="700px"
            selectedStationCode={searchStation}
          />

          {/* Quick Focus Hubs Bar */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
            <span className="text-xs font-bold text-slate-800 block mb-2.5 flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-railway-blue" />
              <span>Quick Focus Junctions, Corridors & Suburban Terminals:</span>
            </span>
            <div className="flex flex-wrap gap-2">
              {popularStations.map((st) => (
                <button
                  key={st.code}
                  onClick={() => setSearchStation(st.code)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                    searchStation.toUpperCase() === st.code
                      ? 'bg-railway-navy text-white shadow-sm ring-2 ring-railway-navy/30'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                  }`}
                >
                  <span className="font-mono font-bold mr-1.5">{st.code}</span>
                  <span className="text-[11px] opacity-90">{st.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
