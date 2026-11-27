import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { NetworkMapData } from '../../types';
import { Layers, Filter, Compass, Train as TrainIcon, Navigation, Maximize2, Zap, GitBranch, MapPin, Search } from 'lucide-react';
import { INDIAN_RAILWAYS_STATIONS } from '../../services/stationCatalog';
import { RAILWAY_SECTIONS } from '../../services/railwayDistances';

interface Props {
  data: NetworkMapData;
  height?: string;
  selectedStationCode?: string;
}

export const RailwayMap: React.FC<Props> = ({
  data,
  height = "700px",
  selectedStationCode,
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersRef = useRef<{ [code: string]: L.Marker }>({});
  const polylineLayersRef = useRef<L.LayerGroup | null>(null);

  // Layer toggles (Module 4)
  const [selectedZone, setSelectedZone] = useState<string>("ALL");
  const [showMainLines, setShowMainLines] = useState<boolean>(true);
  const [showBranchLines, setShowBranchLines] = useState<boolean>(true);
  const [showElectrification, setShowElectrification] = useState<boolean>(false);
  const [showLiveTrains, setShowLiveTrains] = useState<boolean>(true);
  const [stationTypeFilter, setStationTypeFilter] = useState<'ALL' | 'JUNCTION' | 'TERMINAL'>('ALL');

  // Route finder between stations on map
  const [routeSource, setRouteSource] = useState<string>('MMCT');
  const [routeDest, setRouteDest] = useState<string>('ADI');
  const [highlightedRouteActive, setHighlightedRouteActive] = useState<boolean>(false);

  const zones = ["ALL", "WR", "CR", "NR", "NCR", "ER", "ECR", "SR", "SCR", "SWR", "WCR", "NWR", "NER", "NFR", "SER", "ECoR", "SECR", "KR"];

  // Zone distinct colors
  const zoneColors: Record<string, string> = {
    WR: '#0284c7',   // Sky Blue
    CR: '#dc2626',   // Red
    NR: '#16a34a',   // Green
    NCR: '#ea580c',  // Orange
    ER: '#9333ea',   // Purple
    ECR: '#d97706',  // Amber
    SR: '#0d9488',   // Teal
    SCR: '#4f46e5',  // Indigo
    SWR: '#0891b2',  // Cyan
    WCR: '#e11d48',  // Rose
    NWR: '#ca8a04',  // Yellow
    NER: '#059669',  // Emerald
    NFR: '#7c3aed',  // Violet
    SER: '#2563eb',  // Royal Blue
    ECoR: '#c026d3', // Fuchsia
    SECR: '#0284c7', // Sky
    KR: '#eab308'    // Gold
  };

  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
      mapInstanceRef.current = null;
    }

    const map = L.map(mapContainerRef.current, {
      center: [21.5, 76.5],
      zoom: 6,
      zoomControl: true,
      minZoom: 4,
      maxZoom: 18,
    });
    mapInstanceRef.current = map;

    // High performance carto basemap
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors | OpenRailwayMap | RailTrack India',
      maxZoom: 18,
    }).addTo(map);

    const routeGroup = L.layerGroup().addTo(map);
    polylineLayersRef.current = routeGroup;

    // Render Trunk & Corridor Routes
    if (showMainLines || showBranchLines) {
      data.routes.forEach(route => {
        if (route.coordinates.length > 1) {
          const zoneKey = route.source_code === 'MMCT' || route.destination_code === 'MMCT' ? 'WR' :
                          route.source_code === 'CSMT' ? 'CR' :
                          route.source_code === 'NDLS' ? 'NR' :
                          route.source_code === 'HWH' ? 'ER' : 'WR';

          const corridorColor = showElectrification
            ? '#10b981' // Green for 25kV AC Electrified
            : zoneColors[zoneKey] || '#2563eb';

          // Track bed underlay
          L.polyline(route.coordinates, {
            color: '#0f172a',
            weight: 5,
            opacity: 0.4,
            lineCap: 'round',
            lineJoin: 'round'
          }).addTo(routeGroup);

          // Active corridor track line
          const polyline = L.polyline(route.coordinates, {
            color: corridorColor,
            weight: 3.5,
            opacity: 0.9,
            lineCap: 'round',
            lineJoin: 'round'
          }).addTo(routeGroup);

          polyline.bindPopup(`
            <div style="font-family: sans-serif; font-size: 12px; min-width: 190px;">
              <b style="color: ${corridorColor}; font-size: 13px;">${route.train_name}</b><br>
              <span style="font-family: monospace; font-weight: bold;">#${route.train_number}</span> · <span>${route.category}</span><br>
              <div style="margin-top: 4px; padding-top: 4px; border-top: 1px solid #e2e8f0;">
                Route Corridor: <b>${route.source_code}</b> → <b>${route.destination_code}</b><br>
                Track Standard: <b>1676 mm Broad Gauge (Electrified 25 kV AC)</b>
              </div>
              <a href="/train-route?train=${route.train_number}" style="display: inline-block; margin-top: 6px; color: #ea580c; font-weight: 600; text-decoration: none;">
                View Complete Alignment Timeline →
              </a>
            </div>
          `);
        }
      });
    }

    // Combine stations from dataset and authentic master stations
    const combinedStations = [...INDIAN_RAILWAYS_STATIONS];
    data.stations.forEach(st => {
      if (!combinedStations.some(s => s.code.toUpperCase() === st.code.toUpperCase())) {
        combinedStations.push({
          id: st.id,
          code: st.code,
          name: st.name,
          state: st.state,
          district: st.state,
          city: st.name,
          zone: st.zone || 'IR',
          division: 'Operations Division',
          latitude: st.latitude,
          longitude: st.longitude,
          elevation_meters: 25,
          number_of_platforms: st.platforms,
          number_of_lines: st.platforms + 2,
          station_category: st.category || 'NSG-2',
          track_gauge: 'Broad Gauge',
          electrification_status: '25 kV AC Electrified',
          junction_connections: [],
          platform_details: [],
          last_verified: '2026-11-20',
          is_verified: true
        });
      }
    });

    // Filter stations by Zone and Category
    let filteredStations = combinedStations;
    if (selectedZone !== "ALL") {
      filteredStations = filteredStations.filter(s => s.zone === selectedZone);
    }
    if (stationTypeFilter === 'JUNCTION') {
      filteredStations = filteredStations.filter(s => s.name.includes('Junction') || s.station_category?.includes('Junction'));
    } else if (stationTypeFilter === 'TERMINAL') {
      filteredStations = filteredStations.filter(s => s.name.includes('Terminus') || s.name.includes('Central') || s.station_category?.includes('Terminal'));
    }

    // Render Station Markers
    markersRef.current = {};
    filteredStations.forEach(st => {
      const isSelected = selectedStationCode && selectedStationCode.toUpperCase() === st.code.toUpperCase();
      const isJunction = st.name.includes('Junction') || st.code === 'BSR' || st.code === 'DDR' || st.code === 'BRC' || st.code === 'CNB' || st.code === 'PRYJ';
      const markerColor = isSelected ? '#ea580c' : isJunction ? '#7c3aed' : (zoneColors[st.zone || 'WR'] || '#1e3a8a');
      const size = isSelected ? 18 : isJunction ? 14 : 11;

      const stationIcon = L.divIcon({
        className: 'station-dot-icon',
        html: `<div style="background-color: ${markerColor}; width: ${size}px; height: ${size}px; border-radius: 50%; border: 2px solid white; box-shadow: 0 1px 4px rgba(0,0,0,0.5);"></div>`,
        iconSize: [size, size],
        iconAnchor: [size / 2, size / 2],
      });

      const marker = L.marker([st.latitude, st.longitude], { icon: stationIcon }).addTo(map);
      marker.bindPopup(`
        <div style="font-family: sans-serif; font-size: 12px; min-width: 200px;">
          <div style="font-weight: bold; font-size: 14px; color: #0f172a;">${st.name}</div>
          <div style="color: #ea580c; font-weight: 700; margin-top: 1px;">Station Code: ${st.code}</div>
          <div style="color: #475569; margin-top: 4px; line-height: 1.4;">
            Zone: <b>${st.zone || 'IR'}</b> | Division: <b>${st.division || 'Mumbai'}</b><br>
            State: <b>${st.state}</b> | Elevation: <b>${st.elevation_meters || 15} m</b><br>
            Operational Platforms: <b>${st.number_of_platforms}</b><br>
            Category: <b>${st.station_category || 'NSG-2'}</b><br>
            Electrification: <b>${st.electrification_status || '25 kV AC'}</b>
          </div>
          <div style="margin-top: 8px; display: flex; gap: 8px;">
            <a href="/stations/${st.code}" style="background-color: #1e293b; color: white; padding: 3px 8px; border-radius: 6px; font-weight: 600; text-decoration: none; font-size: 11px;">
              Live Station Board
            </a>
            <a href="/trains-between-stations?source=${st.code}&destination=DRD" style="background-color: #ea580c; color: white; padding: 3px 8px; border-radius: 6px; font-weight: 600; text-decoration: none; font-size: 11px;">
              Find Trains
            </a>
          </div>
        </div>
      `);
      markersRef.current[st.code] = marker;
    });

    // Render Live Trains
    if (showLiveTrains && data.live_trains) {
      data.live_trains.forEach(train => {
        const trainIcon = L.divIcon({
          className: 'live-train-radar-icon',
          html: `
            <div style="position: relative; width: 28px; height: 28px; display: flex; align-items: center; justify-content: center;">
              <span style="position: absolute; width: 28px; height: 28px; border-radius: 50%; background: #22c55e; opacity: 0.35; animation: ping 1.5s cubic-bezier(0,0,0.2,1) infinite;"></span>
              <div style="width: 18px; height: 18px; background: #15803d; border: 2px solid white; border-radius: 50%; display: flex; align-items: center; justify-content: center; box-shadow: 0 2px 5px rgba(0,0,0,0.4);">
                <div style="width: 6px; height: 6px; background: white; border-radius: 50%;"></div>
              </div>
            </div>
          `,
          iconSize: [28, 28],
          iconAnchor: [14, 14],
        });

        const trainMarker = L.marker([train.latitude, train.longitude], { icon: trainIcon }).addTo(map);
        trainMarker.bindPopup(`
          <div style="font-family: sans-serif; font-size: 12px; min-width: 180px;">
            <div style="color: #15803d; font-weight: bold; font-size: 13px;">${train.train_name}</div>
            <div style="font-family: monospace; font-weight: bold;">Train #${train.train_number}</div>
            <div style="margin-top: 4px; padding-top: 4px; border-top: 1px solid #e2e8f0; color: #475569;">
              Speed: <b>${train.speed_kmh} km/h</b><br>
              Delay: <b style="color: ${train.delay_minutes > 0 ? '#dc2626' : '#16a34a'}">${train.delay_minutes > 0 ? `${train.delay_minutes} min late` : 'On Time'}</b><br>
              Status: <b>${train.status}</b>
            </div>
            <a href="/live-status/${train.train_number}" style="display: inline-block; margin-top: 6px; color: #0284c7; font-weight: 600; text-decoration: none;">
              Track Live Location →
            </a>
          </div>
        `);
      });
    }

    // Auto-focus selected station
    if (selectedStationCode && markersRef.current[selectedStationCode.toUpperCase()]) {
      const targetMarker = markersRef.current[selectedStationCode.toUpperCase()];
      map.setView(targetMarker.getLatLng(), 11, { animate: true });
      targetMarker.openPopup();
    }
  }, [data, selectedZone, showMainLines, showBranchLines, showElectrification, showLiveTrains, stationTypeFilter, selectedStationCode]);

  // Fullscreen trigger
  const handleFullscreen = () => {
    if (mapContainerRef.current) {
      if (!document.fullscreenElement) {
        mapContainerRef.current.requestFullscreen().catch(err => alert(`Fullscreen error: ${err.message}`));
      } else {
        document.exitFullscreen();
      }
    }
  };

  return (
    <div className="relative rounded-2xl overflow-hidden border border-slate-200 shadow-md bg-white">
      {/* Top Filter and Layer Bar */}
      <div className="bg-slate-900 text-white p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs border-b border-slate-800">
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 font-semibold text-slate-300 mr-1">
            <Layers className="w-4 h-4 text-railway-accent" />
            <span>Map Layers:</span>
          </div>

          <button
            onClick={() => setShowMainLines(!showMainLines)}
            className={`px-2.5 py-1 rounded-lg font-medium transition-colors ${showMainLines ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-400'}`}
          >
            Trunk Corridors
          </button>

          <button
            onClick={() => setShowElectrification(!showElectrification)}
            className={`px-2.5 py-1 rounded-lg font-medium transition-colors flex items-center gap-1 ${showElectrification ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-400'}`}
          >
            <Zap className="w-3 h-3 text-yellow-300" />
            <span>Electrification (25 kV AC)</span>
          </button>

          <button
            onClick={() => setShowLiveTrains(!showLiveTrains)}
            className={`px-2.5 py-1 rounded-lg font-medium transition-colors flex items-center gap-1 ${showLiveTrains ? 'bg-emerald-700 text-white' : 'bg-slate-800 text-slate-400'}`}
          >
            <TrainIcon className="w-3 h-3 text-emerald-300" />
            <span>Live Rolling Stock</span>
          </button>

          {/* Station category filter */}
          <select
            value={stationTypeFilter}
            onChange={(e) => setStationTypeFilter(e.target.value as any)}
            className="bg-slate-800 text-white px-2 py-1 rounded-lg border border-slate-700 font-medium focus:outline-none"
          >
            <option value="ALL">All Stations</option>
            <option value="JUNCTION">Junction Stations Only</option>
            <option value="TERMINAL">Premier Terminals Only</option>
          </select>
        </div>

        {/* Zone Selector & Fullscreen */}
        <div className="flex items-center gap-2">
          <span className="text-slate-400 font-semibold">Zone:</span>
          <select
            value={selectedZone}
            onChange={(e) => setSelectedZone(e.target.value)}
            className="bg-slate-800 text-white px-2.5 py-1 rounded-lg border border-slate-700 font-mono font-semibold focus:outline-none"
          >
            {zones.map(z => (
              <option key={z} value={z}>{z === 'ALL' ? 'All Indian Zones' : z}</option>
            ))}
          </select>

          <button
            onClick={handleFullscreen}
            title="Toggle Fullscreen"
            className="p-1.5 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-300 transition-colors ml-1"
          >
            <Maximize2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Map Container */}
      <div
        ref={mapContainerRef}
        style={{ height, width: "100%" }}
        className="z-0 bg-slate-100"
      />

      {/* Map Legend Overlay */}
      <div className="absolute bottom-4 left-4 z-10 bg-white/95 backdrop-blur-sm p-3 rounded-xl border border-slate-200 shadow-lg text-[11px] text-slate-700 max-w-xs space-y-1.5 hidden sm:block">
        <div className="font-bold text-slate-900 flex items-center gap-1.5 mb-1">
          <Compass className="w-3.5 h-3.5 text-railway-navy" />
          <span>Indian Railways Track & Station Legend</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3.5 h-1 bg-blue-600 rounded"></span>
          <span>Western Railway (WR) Corridor</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3.5 h-1 bg-red-600 rounded"></span>
          <span>Central Railway (CR) Corridor</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3.5 h-1 bg-green-600 rounded"></span>
          <span>Northern Railway (NR) Corridor</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-purple-600 border border-white shadow-sm"></span>
          <span>Railway Junction (Inter-Zone Interchange)</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 border border-white animate-pulse shadow-sm"></span>
          <span>Active GPS Rolling Stock Telemetry</span>
        </div>
      </div>
    </div>
  );
};
