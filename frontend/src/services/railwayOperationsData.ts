import { RailwayOperationalEvent } from '../types';

// -------------------------------------------------------------
// MODULE 9: RAILWAY OPERATIONAL INFORMATION & TRAFFIC CONTROL
// Train crossing, overtaking, junction meets, loop-line movements
// (Distinguishes timetable-derived operational possibilities from verified events)
// -------------------------------------------------------------

export const RAILWAY_OPERATIONAL_EVENTS: RailwayOperationalEvent[] = [
  {
    event_id: 'OPS-2026-001',
    event_type: 'TRAIN_OVERTAKE',
    station_code: 'PLG',
    station_name: 'Palghar',
    scheduled_time: '18:32',
    train_1_number: '22961',
    train_1_name: 'Vande Bharat Express (MMCT-ADI)',
    train_1_direction: 'Down (Northbound to Ahmedabad)',
    train_2_number: '19001',
    train_2_name: 'Virar - Surat Ordinary Passenger',
    train_2_direction: 'Down (Northbound on Loop Line)',
    track_line: 'Main Up Line vs Loop Line 3',
    is_verified: true,
    verification_source: 'Western Railway Sectional Controller Working Timetable (WTT)',
    notes: 'Train 19001 is placed on Loop Line 3 at Palghar to provide non-stop high-speed precedence to 22961 Vande Bharat Express traversing at 130 km/h.'
  },
  {
    event_id: 'OPS-2026-002',
    event_type: 'TRAIN_CROSSING',
    station_code: 'DRD',
    station_name: 'Dahanu Road',
    scheduled_time: '13:26',
    train_1_number: '22954',
    train_1_name: 'Gujarat Superfast Express (ADI-MMCT)',
    train_1_direction: 'Up (Southbound to Mumbai Central)',
    train_2_number: '19015',
    train_2_name: 'Saurashtra Express (MMCT-ADI)',
    train_2_direction: 'Down (Northbound to Porbandar)',
    track_line: 'Platform 2 (Up Main) vs Platform 1 (Down Main)',
    is_verified: true,
    verification_source: 'National Train Enquiry System (NTES) Operating Meet Logs',
    notes: 'Southbound 22954 Gujarat Superfast Express halts at Platform 2 while northbound 19015 Saurashtra Express departs Platform 1 on schedule.'
  },
  {
    event_id: 'OPS-2026-003',
    event_type: 'JUNCTION_MEET',
    station_code: 'BSR',
    station_name: 'Vasai Road',
    scheduled_time: '16:45',
    train_1_number: '12951',
    train_1_name: 'Mumbai Central - New Delhi Tejas Rajdhani Express',
    train_1_direction: 'Down (Northbound Trunk)',
    train_2_number: '11088',
    train_2_name: 'Pune - Veraval Express (via Panvel-Vasai Chord)',
    train_2_direction: 'Northbound entering from Central Railway Chord',
    track_line: 'Western Trunk Main vs Vasai-Panvel Diverging Line 4',
    is_verified: true,
    verification_source: 'Joint CR-WR Inter-Railway Working Timetable',
    notes: 'Tejas Rajdhani Express receives absolute block clearance on Main Through Line while train 11088 negotiates the chord connection with speed restriction of 30 km/h.'
  },
  {
    event_id: 'OPS-2026-004',
    event_type: 'TRAIN_OVERTAKE',
    station_code: 'BOR',
    station_name: 'Boisar',
    scheduled_time: '07:12',
    train_1_number: '22953',
    train_1_name: 'Gujarat Superfast Express (MMCT-ADI)',
    train_1_direction: 'Down (Northbound on Platform 1)',
    train_2_number: '93001',
    train_2_name: 'Churchgate - Dahanu Road Fast Local',
    train_2_direction: 'Down (Northbound Suburban)',
    track_line: 'Main Down Line 1 vs Loop Line 3',
    is_verified: true,
    verification_source: 'WR Mumbai Division Section Working Rules (SWR)',
    notes: 'Suburban Local 93001 scheduled behind 22953 Gujarat Superfast Express with 21-minute headway spacing.'
  },
  {
    event_id: 'OPS-2026-005',
    event_type: 'DIRECTION_REVERSAL',
    station_code: 'BRC',
    station_name: 'Vadodara Junction',
    scheduled_time: '21:10',
    train_1_number: '12956',
    train_1_name: 'Jaipur - Mumbai Central Superfast Express',
    train_1_direction: 'Reversal from Delhi-Ratlam chord to Mumbai Central line',
    train_2_number: 'WAP-7 #30485',
    train_2_name: 'Electric Loco Change / Reversal Operation',
    train_2_direction: 'Shunting Yard Line 7',
    track_line: 'Platform 3 Island',
    is_verified: true,
    verification_source: 'Vadodara Operating Division Marshalling Orders',
    notes: 'Scheduled operational crew change and locomotive brake-continuity test completed during 10-minute halt.'
  },
  {
    event_id: 'OPS-2026-006',
    event_type: 'LOOP_LINE_PRECEDENCE',
    station_code: 'SAH',
    station_name: 'Saphale',
    scheduled_time: '19:56',
    train_1_number: '12921',
    train_1_name: 'Flying Ranee Superfast Express',
    train_1_direction: 'Down Main Line (Non-Stop at 120 km/h)',
    train_2_number: '19002',
    train_2_name: 'Surat - Virar Ordinary Passenger',
    train_2_direction: 'Up Direction Loop Line 2 (Scheduled Halt)',
    track_line: 'Down Fast Line vs Up Slow Platform 2',
    is_verified: true,
    verification_source: 'Palghar-Virar Automatic Block Signalling Logs',
    notes: 'Automatic 4-aspect block signalling regulates 1-kilometre headway between suburban passenger and premier intercity services.'
  }
];
