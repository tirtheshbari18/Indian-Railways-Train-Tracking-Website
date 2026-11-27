import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ALL_VERIFIED_TRAINS } from '../services/comprehensiveTrains';
import { FALLBACK_TRAINS } from '../services/fallbackData';
import { Layers, Train as TrainIcon, Zap, Compass, ArrowRight, ShieldCheck, Star } from 'lucide-react';

interface CategoryCard {
  name: string;
  code: string;
  description: string;
  maxSpeed: string;
  rakeType: string;
  badgeColor: string;
  sampleTrainNumber: string;
  sampleTrainName: string;
}

export const TrainCategoriesPage: React.FC = () => {
  const [selectedCat, setSelectedCat] = useState<string>('ALL');

  const categoriesData: CategoryCard[] = [
    {
      name: 'Vande Bharat Express',
      code: 'Vande Bharat',
      description: 'Indigenous semi-high-speed self-propelled trainset with rapid acceleration and modern passenger amenities.',
      maxSpeed: '160 km/h',
      rakeType: 'Vande Bharat 2.0 (Train 18)',
      badgeColor: 'bg-sky-100 text-sky-800 border-sky-300',
      sampleTrainNumber: '22961',
      sampleTrainName: 'Mumbai Central - Ahmedabad Vande Bharat'
    },
    {
      name: 'Amrit Bharat Express',
      code: 'Amrit Bharat',
      description: 'Push-pull non-air-conditioned premier express connecting major economic and cultural corridors with sealed gangways.',
      maxSpeed: '130 km/h',
      rakeType: 'LHB Push-Pull WAP-5 Dual Loco',
      badgeColor: 'bg-orange-100 text-orange-800 border-orange-300',
      sampleTrainNumber: '15557',
      sampleTrainName: 'Darbhanga - Anand Vihar Terminal Amrit Bharat'
    },
    {
      name: 'Rajdhani Express',
      code: 'Rajdhani',
      description: 'Fully air-conditioned premier intercity sleeper services connecting national capital New Delhi with state capitals.',
      maxSpeed: '130 - 160 km/h',
      rakeType: 'LHB Tejas Smart Sleeper',
      badgeColor: 'bg-red-100 text-red-800 border-red-300',
      sampleTrainNumber: '12951',
      sampleTrainName: 'Mumbai Central - New Delhi Tejas Rajdhani'
    },
    {
      name: 'Shatabdi Express',
      code: 'Shatabdi',
      description: 'Daytime intercity high-speed chair car services connecting metro cities within 4 to 8 hours duration.',
      maxSpeed: '130 - 150 km/h',
      rakeType: 'LHB AC Chair Car & Executive',
      badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
      sampleTrainNumber: '12002',
      sampleTrainName: 'New Delhi - Rani Kamalapati (Bhopal) Shatabdi'
    },
    {
      name: 'Superfast Express (SF)',
      code: 'Superfast',
      description: 'Priority scheduled trains operating at average commercial speed above 55 km/h on broad gauge tracks.',
      maxSpeed: '110 - 130 km/h',
      rakeType: 'LHB / ICF High Capacity',
      badgeColor: 'bg-amber-100 text-amber-800 border-amber-300',
      sampleTrainNumber: '22954',
      sampleTrainName: 'Gujarat Superfast Express (Ahmedabad - Mumbai Central)'
    },
    {
      name: 'Mail / Express',
      code: 'Express',
      description: 'Long-distance inter-state passenger connectivity with scheduled halts at major junctions and district headquarters.',
      maxSpeed: '110 km/h',
      rakeType: 'LHB / ICF Mixed Classes',
      badgeColor: 'bg-blue-100 text-blue-800 border-blue-300',
      sampleTrainNumber: '19015',
      sampleTrainName: 'Saurashtra Express (Mumbai - Porbandar)'
    },
    {
      name: 'MEMU (Mainline EMU)',
      code: 'MEMU',
      description: 'High-frequency electric multiple unit trains operating on 25 kV AC overhead catenary serving non-suburban sections.',
      maxSpeed: '100 km/h',
      rakeType: '3-Phase AC 8/12 Car MEMU',
      badgeColor: 'bg-teal-100 text-teal-800 border-teal-300',
      sampleTrainNumber: '69149',
      sampleTrainName: 'Virar - Dahanu Road MEMU'
    },
    {
      name: 'EMU Suburban Local',
      code: 'EMU Local',
      description: 'The lifeline of metro corridors providing rapid commuter transit with automatic block signalling headway.',
      maxSpeed: '105 km/h',
      rakeType: '12-Car Bombardier / Siemens / Medha EMU',
      badgeColor: 'bg-indigo-100 text-indigo-800 border-indigo-300',
      sampleTrainNumber: '93001',
      sampleTrainName: 'Churchgate - Dahanu Road Fast Local'
    },
    {
      name: 'AC Suburban Local',
      code: 'AC Local',
      description: 'Air-conditioned suburban commuter trains with automatic sliding doors and vestibule interconnectivity.',
      maxSpeed: '105 km/h',
      rakeType: '12-Car Medha AC EMU',
      badgeColor: 'bg-purple-100 text-purple-800 border-purple-300',
      sampleTrainNumber: '93031',
      sampleTrainName: 'Churchgate - Dahanu Road AC Fast Local'
    },
    {
      name: 'Ordinary Passenger',
      code: 'Passenger',
      description: 'Affordable rural and town connectivity stopping at all intermediate wayside stations and halts.',
      maxSpeed: '100 km/h',
      rakeType: 'ICF Unreserved General Coaches',
      badgeColor: 'bg-slate-100 text-slate-800 border-slate-300',
      sampleTrainNumber: '19001',
      sampleTrainName: 'Virar - Surat Ordinary Passenger'
    }
  ];

  return (
    <div className="space-y-6 pb-16">
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <h1 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
          <Layers className="w-6 h-6 text-railway-navy" />
          <span>Indian Railways Train Categories & Service Types</span>
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Explore official classification standards, operational speed tiers, rake allocations, and sample verified train routes.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {categoriesData.map((cat) => (
          <div
            key={cat.code}
            className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className={`text-xs px-2.5 py-1 rounded-full font-bold border ${cat.badgeColor}`}>
                  {cat.name}
                </span>
                <span className="text-xs font-mono font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded">
                  Max: {cat.maxSpeed}
                </span>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed mb-4">{cat.description}</p>

              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 text-[11px] mb-4 space-y-1 font-mono">
                <div>
                  <span className="text-slate-400 font-sans">Rake Standard:</span>{' '}
                  <span className="font-semibold text-slate-800">{cat.rakeType}</span>
                </div>
                <div>
                  <span className="text-slate-400 font-sans">Verified Example:</span>{' '}
                  <span className="font-semibold text-railway-blue">
                    #{cat.sampleTrainNumber} {cat.sampleTrainName}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
              <Link
                to={`/train-search?category=${encodeURIComponent(cat.code)}`}
                className="flex-1 py-2 bg-railway-navy hover:bg-railway-blue text-white rounded-xl text-xs font-bold text-center transition-colors"
              >
                Browse All {cat.name}
              </Link>
              <Link
                to={`/train-route?train=${cat.sampleTrainNumber}`}
                className="py-2 px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold transition-colors"
                title="View Route"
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
