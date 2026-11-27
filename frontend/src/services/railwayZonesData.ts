import { RailwayZone } from '../types';

// -------------------------------------------------------------
// MODULE 8: COMPLETE INDIAN RAILWAYS ZONES & DIVISIONS DATABASE
// Covers all 17/18 Indian Railways zones, their headquarters, divisions, and statistics
// -------------------------------------------------------------

export const INDIAN_RAILWAYS_ZONES: RailwayZone[] = [
  {
    code: 'WR',
    name: 'Western Railway',
    hindi_name: 'पश्चिम रेलवे',
    headquarters: 'Churchgate, Mumbai',
    established_year: 1951,
    route_km: 6182,
    total_stations_count: 1045,
    total_trains_count: 1120,
    important_stations: ['CCG', 'MMCT', 'DDR', 'BVI', 'VR', 'BOR', 'DRD', 'VAPI', 'BL', 'ST', 'BH', 'BRC', 'ANND', 'ADI', 'RTM', 'UJN'],
    divisions: [
      { code: 'MMCT-WR', name: 'Mumbai WR Division', zone_code: 'WR', headquarters: 'Mumbai Central', route_km: 534, important_stations: ['CCG', 'MMCT', 'DDR', 'BVI', 'VR', 'BOR', 'DRD', 'VAPI', 'BL'] },
      { code: 'BRC', name: 'Vadodara Division', zone_code: 'WR', headquarters: 'Vadodara', route_km: 1485, important_stations: ['BRC', 'ST', 'BH', 'ANND', 'AKV'] },
      { code: 'ADI', name: 'Ahmedabad Division', zone_code: 'WR', headquarters: 'Ahmedabad', route_km: 1432, important_stations: ['ADI', 'GNC', 'SBI', 'VG', 'PNU'] },
      { code: 'RTM', name: 'Ratlam Division', zone_code: 'WR', headquarters: 'Ratlam', route_km: 1102, important_stations: ['RTM', 'UJN', 'INDB', 'COR'] },
      { code: 'RJT', name: 'Rajkot Division', zone_code: 'WR', headquarters: 'Rajkot', route_km: 840, important_stations: ['RJT', 'HAPA', 'JAM', 'WKR'] },
      { code: 'BVP', name: 'Bhavnagar Division', zone_code: 'WR', headquarters: 'Bhavnagar', route_km: 1320, important_stations: ['BVC', 'SUNR', 'VRL', 'JND'] }
    ]
  },
  {
    code: 'CR',
    name: 'Central Railway',
    hindi_name: 'मध्य रेलवे',
    headquarters: 'Chhatrapati Shivaji Maharaj Terminus (CSMT), Mumbai',
    established_year: 1951,
    route_km: 4151,
    total_stations_count: 612,
    total_trains_count: 980,
    important_stations: ['CSMT', 'DR', 'TNA', 'KYN', 'PNVL', 'PUNE', 'BSL', 'NGP', 'SUR', 'NK'],
    divisions: [
      { code: 'BB-CR', name: 'Mumbai CR Division', zone_code: 'CR', headquarters: 'CSMT Mumbai', route_km: 575, important_stations: ['CSMT', 'DR', 'KYN', 'TNA', 'PNVL', 'LTT', 'IGP'] },
      { code: 'BSL', name: 'Bhusawal Division', zone_code: 'CR', headquarters: 'Bhusawal', route_km: 1012, important_stations: ['BSL', 'NK', 'MMR', 'JL', 'BD'] },
      { code: 'PUNE', name: 'Pune Division', zone_code: 'CR', headquarters: 'Pune', route_km: 531, important_stations: ['PUNE', 'LNL', 'DD', 'STR', 'KOP'] },
      { code: 'SUR', name: 'Solapur Division', zone_code: 'CR', headquarters: 'Solapur', route_km: 981, important_stations: ['SUR', 'KWV', 'GR', 'WD'] },
      { code: 'NGP-CR', name: 'Nagpur CR Division', zone_code: 'CR', headquarters: 'Nagpur', route_km: 1052, important_stations: ['NGP', 'WR', 'BPQ', 'SEGM'] }
    ]
  },
  {
    code: 'NR',
    name: 'Northern Railway',
    hindi_name: 'उत्तर रेलवे',
    headquarters: 'Baroda House, New Delhi',
    established_year: 1952,
    route_km: 6968,
    total_stations_count: 1148,
    total_trains_count: 1450,
    important_stations: ['NDLS', 'DLI', 'ANVT', 'NZM', 'GZB', 'UMB', 'LDH', 'ASR', 'JAT', 'SVDK', 'LKO', 'BSB'],
    divisions: [
      { code: 'DLI', name: 'Delhi Division', zone_code: 'NR', headquarters: 'New Delhi', route_km: 1395, important_stations: ['NDLS', 'DLI', 'ANVT', 'NZM', 'DEC', 'GZB'] },
      { code: 'UMB', name: 'Ambala Division', zone_code: 'NR', headquarters: 'Ambala Cantt', route_km: 1150, important_stations: ['UMB', 'CDG', 'KLK', 'SRE'] },
      { code: 'FZR', name: 'Firozpur Division', zone_code: 'NR', headquarters: 'Firozpur', route_km: 1540, important_stations: ['LDH', 'JUC', 'ASR', 'JAT', 'SVDK'] },
      { code: 'LKO-NR', name: 'Lucknow NR Division', zone_code: 'NR', headquarters: 'Lucknow', route_km: 1450, important_stations: ['LKO', 'BSB', 'AY', 'FD', 'PBH'] },
      { code: 'MB', name: 'Moradabad Division', zone_code: 'NR', headquarters: 'Moradabad', route_km: 1433, important_stations: ['MB', 'BE', 'HW', 'DDN', 'ROK'] }
    ]
  },
  {
    code: 'NCR',
    name: 'North Central Railway',
    hindi_name: 'उत्तर मध्य रेलवे',
    headquarters: 'Subedarganj, Prayagraj',
    established_year: 2003,
    route_km: 3151,
    total_stations_count: 412,
    total_trains_count: 820,
    important_stations: ['PRYJ', 'CNB', 'AGC', 'AF', 'MTJ', 'GWL', 'VGLJ', 'FTP'],
    divisions: [
      { code: 'PRYJ', name: 'Prayagraj Division', zone_code: 'NCR', headquarters: 'Prayagraj', route_km: 1120, important_stations: ['PRYJ', 'CNB', 'FTP', 'MZP', 'ALJN'] },
      { code: 'AGC', name: 'Agra Division', zone_code: 'NCR', headquarters: 'Agra Cantt', route_km: 980, important_stations: ['AGC', 'AF', 'MTJ', 'BXN', 'DHO'] },
      { code: 'JHS', name: 'Jhansi Division', zone_code: 'NCR', headquarters: 'Virangana Lakshmibai Jhansi', route_km: 1051, important_stations: ['VGLJ', 'GWL', 'BNDA', 'ORAI'] }
    ]
  },
  {
    code: 'ER',
    name: 'Eastern Railway',
    hindi_name: 'पूर्व रेलवे',
    headquarters: 'Fairlie Place, Kolkata',
    established_year: 1952,
    route_km: 2775,
    total_stations_count: 576,
    total_trains_count: 940,
    important_stations: ['HWH', 'SDAH', 'KOAA', 'BWN', 'ASN', 'DGR', 'MLDT', 'BGP'],
    divisions: [
      { code: 'HWH', name: 'Howrah Division', zone_code: 'ER', headquarters: 'Howrah', route_km: 666, important_stations: ['HWH', 'BDC', 'BWN', 'RPH'] },
      { code: 'SDAH', name: 'Sealdah Division', zone_code: 'ER', headquarters: 'Sealdah', route_km: 714, important_stations: ['SDAH', 'KOAA', 'NH', 'RHA'] },
      { code: 'ASN', name: 'Asansol Division', zone_code: 'ER', headquarters: 'Asansol', route_km: 680, important_stations: ['ASN', 'DGR', 'MDP', 'JSME'] },
      { code: 'MLDT', name: 'Malda Division', zone_code: 'ER', headquarters: 'Malda Town', route_km: 715, important_stations: ['MLDT', 'BGP', 'SBG', 'JMP'] }
    ]
  },
  {
    code: 'ECR',
    name: 'East Central Railway',
    hindi_name: 'पूर्व मध्य रेलवे',
    headquarters: 'Hajipur',
    established_year: 2002,
    route_km: 4128,
    total_stations_count: 654,
    total_trains_count: 760,
    important_stations: ['PNBE', 'DNR', 'PPTA', 'DDU', 'GAYA', 'DHN', 'DBG', 'MFP', 'BJU'],
    divisions: [
      { code: 'DNR', name: 'Danapur Division', zone_code: 'ECR', headquarters: 'Danapur (Patna)', route_km: 752, important_stations: ['PNBE', 'DNR', 'PPTA', 'ARA', 'BXR'] },
      { code: 'DDU', name: 'Pt Deen Dayal Upadhyaya Division', zone_code: 'ECR', headquarters: 'DDU (Mughalsarai)', route_km: 780, important_stations: ['DDU', 'GAYA', 'DOS', 'SSM'] },
      { code: 'DHN', name: 'Dhanbad Division', zone_code: 'ECR', headquarters: 'Dhanbad', route_km: 1045, important_stations: ['DHN', 'GMO', 'KQR', 'BRKA'] },
      { code: 'SPJ', name: 'Samastipur Division', zone_code: 'ECR', headquarters: 'Samastipur', route_km: 840, important_stations: ['SPJ', 'DBG', 'RXL', 'JYG', 'NKE'] },
      { code: 'SEE', name: 'Sonpur Division', zone_code: 'ECR', headquarters: 'Sonpur', route_km: 711, important_stations: ['SEE', 'HJP', 'MFP', 'BJU', 'KGG'] }
    ]
  },
  {
    code: 'SR',
    name: 'Southern Railway',
    hindi_name: 'दक्षिण रेलवे',
    headquarters: 'Chennai',
    established_year: 1951,
    route_km: 5079,
    total_stations_count: 727,
    total_trains_count: 880,
    important_stations: ['MAS', 'MS', 'TBM', 'CBE', 'MDU', 'TPJ', 'ERS', 'TVC', 'CLT'],
    divisions: [
      { code: 'MAS', name: 'Chennai Division', zone_code: 'SR', headquarters: 'Chennai Central', route_km: 697, important_stations: ['MAS', 'MS', 'TBM', 'AJJ', 'KPD'] },
      { code: 'TPJ', name: 'Tiruchirappalli Division', zone_code: 'SR', headquarters: 'Tiruchirappalli', route_km: 1025, important_stations: ['TPJ', 'TJ', 'VM', 'KMU'] },
      { code: 'MDU', name: 'Madurai Division', zone_code: 'SR', headquarters: 'Madurai', route_km: 1356, important_stations: ['MDU', 'DG', 'TEN', 'RMM'] },
      { code: 'PGT', name: 'Palakkad Division', zone_code: 'SR', headquarters: 'Palakkad', route_km: 578, important_stations: ['PGT', 'SRR', 'CLT', 'CAN', 'MAQ'] },
      { code: 'SA', name: 'Salem Division', zone_code: 'SR', headquarters: 'Salem', route_km: 795, important_stations: ['SA', 'ED', 'CBE', 'TUP'] },
      { code: 'TVC', name: 'Thiruvananthapuram Division', zone_code: 'SR', headquarters: 'Thiruvananthapuram', route_km: 628, important_stations: ['TVC', 'QLN', 'KTYM', 'ALLP', 'ERS'] }
    ]
  },
  {
    code: 'SCR',
    name: 'South Central Railway',
    hindi_name: 'दक्षिण मध्य रेलवे',
    headquarters: 'Rail Nilayam, Secunderabad',
    established_year: 1966,
    route_km: 6128,
    total_stations_count: 745,
    total_trains_count: 910,
    important_stations: ['SC', 'HYB', 'KCG', 'BZA', 'GNT', 'RU', 'TPTY', 'WL', 'KZJ'],
    divisions: [
      { code: 'SC', name: 'Secunderabad Division', zone_code: 'SCR', headquarters: 'Secunderabad', route_km: 1313, important_stations: ['SC', 'KZJ', 'WL', 'RDM'] },
      { code: 'HYB', name: 'Hyderabad Division', zone_code: 'SCR', headquarters: 'Hyderabad Deccan', route_km: 654, important_stations: ['HYB', 'KCG', 'NZB', 'MBNR'] },
      { code: 'BZA', name: 'Vijayawada Division', zone_code: 'SCR', headquarters: 'Vijayawada', route_km: 964, important_stations: ['BZA', 'EE', 'RJY', 'OGL'] },
      { code: 'GTL', name: 'Guntakal Division', zone_code: 'SCR', headquarters: 'Guntakal', route_km: 1450, important_stations: ['GTL', 'RU', 'TPTY', 'RC', 'HX'] },
      { code: 'GNT', name: 'Guntur Division', zone_code: 'SCR', headquarters: 'Guntur', route_km: 630, important_stations: ['GNT', 'NDL', 'DKD'] },
      { code: 'NED', name: 'Nanded Division', zone_code: 'SCR', headquarters: 'Nanded', route_km: 1117, important_stations: ['NED', 'PAU', 'AWB', 'J'] }
    ]
  },
  {
    code: 'SWR',
    name: 'South Western Railway',
    hindi_name: 'दक्षिण पश्चिम रेलवे',
    headquarters: 'Rail Soudha, Hubballi',
    established_year: 2003,
    route_km: 3566,
    total_stations_count: 368,
    total_trains_count: 510,
    important_stations: ['SBC', 'SMVB', 'YPR', 'UBL', 'MYS', 'BGM', 'BAY'],
    divisions: [
      { code: 'SBC', name: 'Bengaluru Division', zone_code: 'SWR', headquarters: 'Bengaluru', route_km: 1027, important_stations: ['SBC', 'SMVB', 'YPR', 'BWT', 'TK'] },
      { code: 'UBL', name: 'Hubballi Division', zone_code: 'SWR', headquarters: 'Hubballi', route_km: 1215, important_stations: ['UBL', 'BGM', 'GDG', 'BAY', 'VSG'] },
      { code: 'MYS', name: 'Mysuru Division', zone_code: 'SWR', headquarters: 'Mysuru', route_km: 1324, important_stations: ['MYS', 'HAS', 'ASK', 'DVG'] }
    ]
  },
  {
    code: 'WCR',
    name: 'West Central Railway',
    hindi_name: 'पश्चिम मध्य रेलवे',
    headquarters: 'Jabalpur',
    established_year: 2003,
    route_km: 2997,
    total_stations_count: 324,
    total_trains_count: 620,
    important_stations: ['JBP', 'BPL', 'RKMP', 'ET', 'KOTA', 'KTE', 'STA'],
    divisions: [
      { code: 'JBP', name: 'Jabalpur Division', zone_code: 'WCR', headquarters: 'Jabalpur', route_km: 1045, important_stations: ['JBP', 'KTE', 'STA', 'PPI'] },
      { code: 'BPL', name: 'Bhopal Division', zone_code: 'WCR', headquarters: 'Bhopal', route_km: 994, important_stations: ['BPL', 'RKMP', 'ET', 'BINA', 'HD'] },
      { code: 'KOTA', name: 'Kota Division', zone_code: 'WCR', headquarters: 'Kota', route_km: 958, important_stations: ['KOTA', 'SWM', 'BTE', 'GGC', 'RMA'] }
    ]
  },
  {
    code: 'NWR',
    name: 'North Western Railway',
    hindi_name: 'उत्तर पश्चिम रेलवे',
    headquarters: 'Jaipur',
    established_year: 2002,
    route_km: 5553,
    total_stations_count: 578,
    total_trains_count: 580,
    important_stations: ['JP', 'AII', 'JU', 'BKN', 'ABR', 'FL', 'RE'],
    divisions: [
      { code: 'JP', name: 'Jaipur Division', zone_code: 'NWR', headquarters: 'Jaipur', route_km: 1150, important_stations: ['JP', 'FL', 'BKI', 'AWR', 'RE'] },
      { code: 'AII', name: 'Ajmer Division', zone_code: 'NWR', headquarters: 'Ajmer', route_km: 1220, important_stations: ['AII', 'ABR', 'FA', 'MJ', 'BHL'] },
      { code: 'JU', name: 'Jodhpur Division', zone_code: 'NWR', headquarters: 'Jodhpur', route_km: 1610, important_stations: ['JU', 'BME', 'DNA', 'MTD'] },
      { code: 'BKN', name: 'Bikaner Division', zone_code: 'NWR', headquarters: 'Bikaner', route_km: 1573, important_stations: ['BKN', 'SGNR', 'HMH', 'CUR', 'RTGH'] }
    ]
  },
  {
    code: 'NER',
    name: 'North Eastern Railway',
    hindi_name: 'पूर्वोत्तर रेलवे',
    headquarters: 'Gorakhpur',
    established_year: 1952,
    route_km: 3887,
    total_stations_count: 498,
    total_trains_count: 480,
    important_stations: ['GKP', 'LJN', 'CPR', 'BST', 'GD', 'SV', 'MAU', 'IZN'],
    divisions: [
      { code: 'LJN', name: 'Lucknow NER Division', zone_code: 'NER', headquarters: 'Lucknow Junction', route_km: 1195, important_stations: ['LJN', 'GKP', 'BST', 'GD', 'ASH'] },
      { code: 'BSB-NER', name: 'Varanasi NER Division', zone_code: 'NER', headquarters: 'Varanasi', route_km: 1320, important_stations: ['BSB', 'CPR', 'SV', 'MAU', 'BUI'] },
      { code: 'IZN', name: 'Izzatnagar Division', zone_code: 'NER', headquarters: 'Bareilly (Izzatnagar)', route_km: 1372, important_stations: ['IZN', 'BC', 'KGM', 'FBD', 'KSJ'] }
    ]
  },
  {
    code: 'NFR',
    name: 'Northeast Frontier Railway',
    hindi_name: 'पूर्वोत्तर सीमांत रेलवे',
    headquarters: 'Maligaon, Guwahati',
    established_year: 1958,
    route_km: 4148,
    total_stations_count: 535,
    total_trains_count: 410,
    important_stations: ['GHY', 'KYQ', 'NJP', 'DBRG', 'APDJ', 'KIR', 'NBQ', 'LMG'],
    divisions: [
      { code: 'KIR', name: 'Katihar Division', zone_code: 'NFR', headquarters: 'Katihar', route_km: 980, important_stations: ['KIR', 'NJP', 'MLDT', 'PRNA'] },
      { code: 'APDJ', name: 'Alipurduar Division', zone_code: 'NFR', headquarters: 'Alipurduar', route_km: 740, important_stations: ['APDJ', 'NOQ', 'NCB', 'BNV'] },
      { code: 'RNY', name: 'Rangiya Division', zone_code: 'NFR', headquarters: 'Rangiya', route_km: 720, important_stations: ['RNY', 'NBQ', 'RPAN', 'MZS'] },
      { code: 'LMG', name: 'Lumding Division', zone_code: 'NFR', headquarters: 'Lumding', route_km: 920, important_stations: ['LMG', 'GHY', 'KYQ', 'BPB', 'SCL'] },
      { code: 'TSK', name: 'Tinsukia Division', zone_code: 'NFR', headquarters: 'Tinsukia', route_km: 788, important_stations: ['TSK', 'DBRG', 'MXN', 'SLGR'] }
    ]
  },
  {
    code: 'SER',
    name: 'South Eastern Railway',
    hindi_name: 'दक्षिण पूर्व रेलवे',
    headquarters: 'Garden Reach, Kolkata',
    established_year: 1955,
    route_km: 2714,
    total_stations_count: 363,
    total_trains_count: 670,
    important_stations: ['HWH', 'KGP', 'TATA', 'ROU', 'CKP', 'RNC', 'ADRA', 'BKSC'],
    divisions: [
      { code: 'KGP', name: 'Kharagpur Division', zone_code: 'SER', headquarters: 'Kharagpur', route_km: 840, important_stations: ['KGP', 'SRC', 'SHM', 'BLDA'] },
      { code: 'ADRA', name: 'Adra Division', zone_code: 'SER', headquarters: 'Adra', route_km: 694, important_stations: ['ADRA', 'BQA', 'BJE', 'BBM'] },
      { code: 'CKP', name: 'Chakradharpur Division', zone_code: 'SER', headquarters: 'Chakradharpur', route_km: 780, important_stations: ['CKP', 'TATA', 'ROU', 'JSG'] },
      { code: 'RNC', name: 'Ranchi Division', zone_code: 'SER', headquarters: 'Ranchi', route_km: 400, important_stations: ['RNC', 'HTE', 'MURI', 'LOH'] }
    ]
  },
  {
    code: 'ECoR',
    name: 'East Coast Railway',
    hindi_name: 'पूर्व तट रेलवे',
    headquarters: 'Bhubaneswar',
    established_year: 2003,
    route_km: 2794,
    total_stations_count: 310,
    total_trains_count: 490,
    important_stations: ['BBS', 'PURI', 'CTC', 'VSKP', 'VZM', 'BAM', 'SBP'],
    divisions: [
      { code: 'KUR', name: 'Khurda Road Division', zone_code: 'ECoR', headquarters: 'Khurda Road', route_km: 980, important_stations: ['BBS', 'PURI', 'CTC', 'KUR', 'BAM'] },
      { code: 'WAT', name: 'Waltair Division', zone_code: 'ECoR', headquarters: 'Visakhapatnam', route_km: 1104, important_stations: ['VSKP', 'VZM', 'CHE', 'KRPU'] },
      { code: 'SBP', name: 'Sambalpur Division', zone_code: 'ECoR', headquarters: 'Sambalpur', route_km: 710, important_stations: ['SBP', 'TIG', 'BLGR', 'BRGA'] }
    ]
  },
  {
    code: 'SECR',
    name: 'South East Central Railway',
    hindi_name: 'दक्षिण पूर्व मध्य रेलवे',
    headquarters: 'Bilaspur',
    established_year: 2003,
    route_km: 2453,
    total_stations_count: 260,
    total_trains_count: 380,
    important_stations: ['BSP', 'R', 'DURG', 'G', 'CPH'],
    divisions: [
      { code: 'BSP', name: 'Bilaspur Division', zone_code: 'SECR', headquarters: 'Bilaspur', route_km: 1102, important_stations: ['BSP', 'RIG', 'CPH', 'KRBA'] },
      { code: 'R', name: 'Raipur Division', zone_code: 'SECR', headquarters: 'Raipur', route_km: 670, important_stations: ['R', 'DURG', 'BYT', 'BPHB'] },
      { code: 'NGP-SECR', name: 'Nagpur SECR Division', zone_code: 'SECR', headquarters: 'Nagpur', route_km: 681, important_stations: ['G', 'NAB', 'BTC', 'WSA'] }
    ]
  },
  {
    code: 'KR',
    name: 'Konkan Railway',
    hindi_name: 'कोंकण रेलवे',
    headquarters: 'CBD Belapur, Navi Mumbai',
    established_year: 1998,
    route_km: 741,
    total_stations_count: 67,
    total_trains_count: 95,
    important_stations: ['ROHA', 'RN', 'SWV', 'MAO', 'KAWR', 'UD', 'MAJN'],
    divisions: [
      { code: 'RN', name: 'Ratnagiri Division', zone_code: 'KR', headquarters: 'Ratnagiri', route_km: 370, important_stations: ['ROHA', 'MNI', 'KHED', 'CHI', 'RN', 'SWV'] },
      { code: 'KAWR', name: 'Karwar Division', zone_code: 'KR', headquarters: 'Karwar', route_km: 371, important_stations: ['MAO', 'KAWR', 'KT', 'BTJL', 'KUDA', 'UD', 'MAJN'] }
    ]
  },
  {
    code: 'MRK',
    name: 'Metro Railway Kolkata',
    hindi_name: 'कोलकाता मेट्रो',
    headquarters: 'Metro Rail Bhavan, Kolkata',
    established_year: 1984,
    route_km: 48,
    total_stations_count: 40,
    total_trains_count: 288,
    important_stations: ['Kavi Subhash', 'Dum Dum', 'Dakshineswar', 'Howrah Maidan', 'Esplanade'],
    divisions: [
      { code: 'METRO', name: 'Kolkata Metro Division', zone_code: 'MRK', headquarters: 'Kolkata', route_km: 48, important_stations: ['Dum Dum', 'Esplanade', 'Howrah Maidan'] }
    ]
  }
];

export function getZoneByCode(code: string): RailwayZone | undefined {
  if (!code) return undefined;
  const clean = code.trim().toUpperCase();
  return INDIAN_RAILWAYS_ZONES.find(z => z.code === clean);
}
