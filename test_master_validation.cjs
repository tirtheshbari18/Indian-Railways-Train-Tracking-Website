// Master Acceptance Validation Test Script
const fs = require('fs');
const path = require('path');

console.log('====================================================');
console.log('INDIAN RAILWAYS MASTER VALIDATION & ACCEPTANCE SUITE');
console.log('====================================================\n');

let passedTests = 0;
let totalTests = 0;

function assert(condition, message) {
  totalTests++;
  if (condition) {
    console.log(`[PASS] ${message}`);
    passedTests++;
  } else {
    console.error(`[FAIL] ${message}`);
    process.exitCode = 1;
  }
}

// 1. Check Stations Master
const stationCatalogPath = path.join(__dirname, 'frontend/src/services/stationCatalog.ts');
assert(fs.existsSync(stationCatalogPath), 'stationCatalog.ts exists');
const stationContent = fs.readFileSync(stationCatalogPath, 'utf8');

assert(stationContent.includes("code: 'BOR'") && stationContent.includes("Boisar"), 'Boisar (BOR) station exists in station catalog');
assert(stationContent.includes("code: 'DRD'") && stationContent.includes("Dahanu Road"), 'Dahanu Road (DRD) station exists in station catalog');
assert(stationContent.includes("code: 'PLG'") && stationContent.includes("Palghar"), 'Palghar (PLG) station exists in station catalog');
assert(stationContent.includes("code: 'VR'") && stationContent.includes("Virar"), 'Virar (VR) station exists in station catalog');
assert(stationContent.includes("code: 'MMCT'"), 'Mumbai Central (MMCT) station exists');
assert(stationContent.includes("code: 'ADI'"), 'Ahmedabad (ADI) station exists');
assert(stationContent.includes("code: 'NDLS'"), 'New Delhi (NDLS) station exists');

// 2. Check Train Master & Specific Bug Fix (22954, Boisar-Dahanu)
const trainCatalogPath = path.join(__dirname, 'frontend/src/services/comprehensiveTrains.ts');
assert(fs.existsSync(trainCatalogPath), 'comprehensiveTrains.ts exists');
const trainContent = fs.readFileSync(trainCatalogPath, 'utf8');

assert(trainContent.includes("train_number: '22954'") && trainContent.includes("Gujarat Superfast Express"), 'Train 22954 Gujarat SF Express exists');
assert(trainContent.includes("train_number: '22953'") && trainContent.includes("Gujarat Superfast Express"), 'Train 22953 Gujarat SF Express exists');

// Count trains that stop at Boisar and Dahanu Road
const northSuburbanMatches = (trainContent.match(/num: '930/g) || []).length;
const southSuburbanMatches = (trainContent.match(/num: '930/g) || []).length;
const memuMatches = (trainContent.match(/num: '691/g) || []).length;
console.log(`\nSuburban and MEMU services count: ~${northSuburbanMatches + memuMatches} services`);

assert(northSuburbanMatches >= 20, 'At least 20 Western Railway Dahanu locals present');
assert(memuMatches >= 14, 'At least 14 Virar-Dahanu MEMU trains present');

// 3. Check Zones & Divisions
const zonesPath = path.join(__dirname, 'frontend/src/services/railwayZonesData.ts');
assert(fs.existsSync(zonesPath), 'railwayZonesData.ts exists');
const zonesContent = fs.readFileSync(zonesPath, 'utf8');
assert(zonesContent.includes("code: 'WR'"), 'Western Railway (WR) exists');
assert(zonesContent.includes("code: 'CR'"), 'Central Railway (CR) exists');
assert(zonesContent.includes("code: 'NR'"), 'Northern Railway (NR) exists');
assert(zonesContent.includes("code: 'SR'"), 'Southern Railway (SR) exists');
assert(zonesContent.includes("code: 'ER'"), 'Eastern Railway (ER) exists');
assert(zonesContent.includes("divisions: ["), 'Divisions are populated');

// 4. Check Railway Chainage & Distances
const distancesPath = path.join(__dirname, 'frontend/src/services/railwayDistances.ts');
assert(fs.existsSync(distancesPath), 'railwayDistances.ts exists');
const distContent = fs.readFileSync(distancesPath, 'utf8');
assert(distContent.includes("from_station_code: 'BOR'") && distContent.includes("to_station_code: 'VGN'"), 'Boisar to Vangaon distance section exists');
assert(distContent.includes("from_station_code: 'VGN'") && distContent.includes("to_station_code: 'DRD'"), 'Vangaon to Dahanu Road distance section exists');

// 5. Check Operational Events & Data Sources
const opsPath = path.join(__dirname, 'frontend/src/services/railwayOperationsData.ts');
assert(fs.existsSync(opsPath), 'railwayOperationsData.ts exists');

const dataSourcesPath = path.join(__dirname, 'frontend/src/services/dataSourceRegistry.ts');
assert(fs.existsSync(dataSourcesPath), 'dataSourceRegistry.ts exists');
const dsContent = fs.readFileSync(dataSourcesPath, 'utf8');
assert(dsContent.includes("total_trains_imported"), 'Dataset metrics total_trains_imported exists');
assert(dsContent.includes("total_stations_imported"), 'Dataset metrics total_stations_imported exists');
assert(dsContent.includes("dataset_version"), 'Dataset version exists');

// 6. Check All Requested Pages
const pages = [
  'TrainsBetweenStationsPage.tsx',
  'AllTrainsPage.tsx',
  'TrainCategoriesPage.tsx',
  'RailwayZonesPage.tsx',
  'RailwayDivisionsPage.tsx',
  'RailwayDistancesPage.tsx',
  'RailwayOperationsPage.tsx',
  'SpecialTrainsPage.tsx',
  'DataSourcesPage.tsx',
  'RailwayMapPage.tsx',
  'TrainSearchPage.tsx',
  'TrainLiveStatusPage.tsx',
  'TrainRoutePage.tsx',
  'StationSearchPage.tsx',
  'StationDetailsPage.tsx',
  'AdminDashboardPage.tsx'
];

console.log('\nChecking all required UI pages:');
pages.forEach(p => {
  const pPath = path.join(__dirname, 'frontend/src/pages', p);
  assert(fs.existsSync(pPath), `Page ${p} exists`);
});

console.log('\n====================================================');
console.log(`VALIDATION RESULTS: ${passedTests} / ${totalTests} TESTS PASSED`);
console.log('====================================================\n');
