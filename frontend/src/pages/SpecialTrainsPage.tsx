import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Calendar, Clock, MapPin, ArrowRight, Radio, Compass } from 'lucide-react';

interface SpecialTrainItem {
  number: string;
  name: string;
  specialType: string;
  source: string;
  destination: string;
  validPeriod: string;
  frequency: string;
  classes: string;
  depTime: string;
  arrTime: string;
  distance: string;
}

export const SpecialTrainsPage: React.FC = () => {
  const [filterType, setFilterType] = useState('ALL');

  const specialTrains: SpecialTrainItem[] = [
    {
      number: '09085',
      name: 'Borivali - Valsad Special MEMU',
      specialType: 'Festival Special',
      source: 'Borivali (BVI)',
      destination: 'Valsad (BL)',
      validPeriod: '01 Nov 2026 - 31 Dec 2026',
      frequency: 'Daily',
      classes: '2S',
      depTime: '07:20',
      arrTime: '10:45',
      distance: '169 km'
    },
    {
      number: '09086',
      name: 'Valsad - Borivali Special MEMU',
      specialType: 'Festival Special',
      source: 'Valsad (BL)',
      destination: 'Borivali (BVI)',
      validPeriod: '01 Nov 2026 - 31 Dec 2026',
      frequency: 'Daily',
      classes: '2S',
      depTime: '17:15',
      arrTime: '20:30',
      distance: '169 km'
    },
    {
      number: '09159',
      name: 'Bandra Terminus - Vapi MEMU Special',
      specialType: 'Holiday Special',
      source: 'Bandra Terminus (BDTS)',
      destination: 'Vapi (VAPI)',
      validPeriod: 'Seasonal Winter 2026',
      frequency: 'Daily',
      classes: '2S',
      depTime: '09:40',
      arrTime: '13:10',
      distance: '162 km'
    },
    {
      number: '09160',
      name: 'Vapi - Bandra Terminus MEMU Special',
      specialType: 'Holiday Special',
      source: 'Vapi (VAPI)',
      destination: 'Bandra Terminus (BDTS)',
      validPeriod: 'Seasonal Winter 2026',
      frequency: 'Daily',
      classes: '2S',
      depTime: '14:20',
      arrTime: '18:05',
      distance: '162 km'
    },
    {
      number: '02245',
      name: 'Patna - New Delhi AC Vande Bharat Clone Special',
      specialType: 'Diwali / Chhath Puja Special',
      source: 'Patna Junction (PNBE)',
      destination: 'New Delhi (NDLS)',
      validPeriod: 'Seasonal Festive Rush 2026',
      frequency: 'Tri-Weekly (Tue, Thu, Sun)',
      classes: '3A,2A,1A',
      depTime: '19:00',
      arrTime: '07:00',
      distance: '998 km'
    },
    {
      number: '04115',
      name: 'Subedarganj - Anand Vihar Superfast Special',
      specialType: 'Pilgrim Special (Magh Mela)',
      source: 'Subedarganj (SFG)',
      destination: 'Anand Vihar (ANVT)',
      validPeriod: 'Jan 2026 - Mar 2026',
      frequency: 'Weekly',
      classes: 'SL,3A,2A',
      depTime: '20:15',
      arrTime: '06:00',
      distance: '628 km'
    }
  ];

  const filtered = filterType === 'ALL'
    ? specialTrains
    : specialTrains.filter(t => t.specialType.toLowerCase().includes(filterType.toLowerCase()));

  return (
    <div className="space-y-6 pb-16">
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-amber-500" />
            <span>Indian Railways Special Trains & Temporary Services</span>
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Active festival specials, holiday rush, examination specials, and seasonal pilgrimage trains with operating validity periods.
          </p>
        </div>

        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          className="px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold focus:ring-2 focus:ring-railway-navy focus:outline-none bg-white"
        >
          <option value="ALL">All Special Types</option>
          <option value="Festival">Festival Specials</option>
          <option value="Holiday">Holiday Specials</option>
          <option value="Pilgrim">Pilgrim Specials</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(train => (
          <div
            key={train.number}
            className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:border-slate-300 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono font-bold text-xs bg-amber-500 text-slate-950 px-2 py-0.5 rounded">
                  #{train.number}
                </span>
                <span className="text-[11px] font-semibold text-amber-800 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full">
                  {train.specialType}
                </span>
              </div>

              <h3 className="font-bold text-slate-900 text-sm mb-1">{train.name}</h3>

              <div className="text-xs text-slate-500 mb-3 flex items-center gap-1 font-medium">
                <span>{train.source}</span>
                <ArrowRight className="w-3 h-3 text-slate-400" />
                <span>{train.destination}</span>
              </div>

              <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100 text-[11px] font-mono space-y-1 mb-4">
                <div className="flex justify-between">
                  <span className="text-slate-400 font-sans">Timetable:</span>
                  <span className="font-bold text-slate-800">{train.depTime} → {train.arrTime}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400 font-sans">Distance:</span>
                  <span className="font-bold text-slate-800">{train.distance}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400 font-sans">Validity:</span>
                  <span className="font-semibold text-slate-700">{train.validPeriod}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
              <Link
                to={`/train-route?train=${train.number}`}
                className="flex-1 py-1.5 bg-railway-navy hover:bg-railway-blue text-white rounded-lg text-xs font-semibold text-center transition-colors"
              >
                View Route
              </Link>
              <Link
                to={`/live-status/${train.number}`}
                className="flex-1 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold text-center transition-colors"
              >
                Live Radar
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
