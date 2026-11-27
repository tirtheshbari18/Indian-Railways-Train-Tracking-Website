import React, { useState } from 'react';
import { RAILWAY_OPERATIONAL_EVENTS } from '../services/railwayOperationsData';
import { RailwayOperationalEvent } from '../types';
import { Activity, Radio, AlertCircle, Compass, CheckCircle2, Shuffle, GitMerge, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const RailwayOperationsPage: React.FC = () => {
  const [filterType, setFilterType] = useState<string>('ALL');

  const filtered = filterType === 'ALL'
    ? RAILWAY_OPERATIONAL_EVENTS
    : RAILWAY_OPERATIONAL_EVENTS.filter(e => e.event_type === filterType);

  return (
    <div className="space-y-6 pb-16">
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
            <Activity className="w-6 h-6 text-railway-navy" />
            <span>Railway Operational Traffic Control & Live Crossings</span>
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Sectional traffic operations including train crossings, overtakes, junction meets, loop-line precedence, and locomotive reversals.
          </p>
        </div>

        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          className="px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold focus:ring-2 focus:ring-railway-navy focus:outline-none bg-white"
        >
          <option value="ALL">All Operational Events</option>
          <option value="TRAIN_OVERTAKE">Train Overtake Events</option>
          <option value="TRAIN_CROSSING">Train Crossing Events</option>
          <option value="JUNCTION_MEET">Junction Meets</option>
          <option value="DIRECTION_REVERSAL">Direction Reversals</option>
          <option value="LOOP_LINE_PRECEDENCE">Loop-Line Precedence</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map(event => (
          <div
            key={event.event_id}
            className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:border-slate-300 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-xs font-bold bg-slate-100 text-slate-700 px-2 py-0.5 rounded">
                  {event.event_id}
                </span>
                <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Verified Operation</span>
                </span>
              </div>

              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs px-2 py-0.5 rounded font-bold bg-slate-900 text-white uppercase">
                  {event.event_type.replace(/_/g, ' ')}
                </span>
                <span className="text-xs text-slate-500">at</span>
                <span className="text-xs font-bold text-slate-900">
                  {event.station_name} ({event.station_code})
                </span>
                <span className="text-xs font-mono font-bold text-amber-600 ml-auto">
                  {event.scheduled_time}
                </span>
              </div>

              {/* Trains involved */}
              <div className="space-y-2 bg-slate-50 p-3 rounded-xl border border-slate-100 text-xs my-3">
                <div className="flex items-center justify-between border-b border-slate-200/60 pb-1.5">
                  <div>
                    <span className="font-mono font-bold text-slate-900 mr-1.5">#{event.train_1_number}</span>
                    <span className="font-semibold text-slate-800">{event.train_1_name}</span>
                  </div>
                  <span className="text-[10px] text-slate-500 font-medium">{event.train_1_direction}</span>
                </div>
                <div className="flex items-center justify-between pt-0.5">
                  <div>
                    <span className="font-mono font-bold text-slate-900 mr-1.5">#{event.train_2_number}</span>
                    <span className="font-semibold text-slate-800">{event.train_2_name}</span>
                  </div>
                  <span className="text-[10px] text-slate-500 font-medium">{event.train_2_direction}</span>
                </div>
              </div>

              <div className="text-xs text-slate-600 mb-2 leading-relaxed">
                {event.notes}
              </div>

              <div className="text-[11px] text-slate-400 font-mono">
                Track: <span className="text-slate-700 font-medium">{event.track_line}</span>
              </div>
            </div>

            <div className="pt-3 mt-3 border-t border-slate-100 text-[10px] text-slate-400 flex items-center justify-between">
              <span>Source: {event.verification_source}</span>
              <Link
                to={`/train-route?train=${event.train_1_number}`}
                className="text-railway-navy font-semibold hover:underline"
              >
                Track #{event.train_1_number} →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
