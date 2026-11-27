import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import { Navbar } from './components/common/Navbar';
import { Sidebar } from './components/common/Sidebar';
import { Footer } from './components/common/Footer';

// Pages
import { HomePage } from './pages/HomePage';
import { TrainSearchPage } from './pages/TrainSearchPage';
import { TrainsBetweenStationsPage } from './pages/TrainsBetweenStationsPage';
import { TrainLiveStatusPage } from './pages/TrainLiveStatusPage';
import { TrainRoutePage } from './pages/TrainRoutePage';
import { AllTrainsPage } from './pages/AllTrainsPage';
import { TrainCategoriesPage } from './pages/TrainCategoriesPage';
import { StationSearchPage } from './pages/StationSearchPage';
import { StationDetailsPage } from './pages/StationDetailsPage';
import { TrainTimetablePage } from './pages/TrainTimetablePage';
import { TrainComparisonPage } from './pages/TrainComparisonPage';
import { RailwayMapPage } from './pages/RailwayMapPage';
import { RailwayZonesPage } from './pages/RailwayZonesPage';
import { RailwayDivisionsPage } from './pages/RailwayDivisionsPage';
import { RailwayDistancesPage } from './pages/RailwayDistancesPage';
import { RailwayOperationsPage } from './pages/RailwayOperationsPage';
import { SpecialTrainsPage } from './pages/SpecialTrainsPage';
import { DataSourcesPage } from './pages/DataSourcesPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { UserProfilePage } from './pages/UserProfilePage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { SystemStatusPage } from './pages/SystemStatusPage';

export function App() {
  return (
    <Router>
      <AuthProvider>
        <ToastProvider>
          <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
            <Navbar />
            <div className="flex-1 flex max-w-7xl w-full mx-auto">
              <Sidebar />
              <main className="flex-1 p-4 sm:p-6 lg:p-8 min-w-0 max-w-full">
                <Routes>
                  {/* 1. Home dashboard */}
                  <Route path="/" element={<HomePage />} />

                  {/* 2. Trains between stations (Module 6) */}
                  <Route path="/trains-between-stations" element={<TrainsBetweenStationsPage />} />

                  {/* 3. Train search */}
                  <Route path="/train-search" element={<TrainSearchPage />} />

                  {/* 4. All trains master catalog (Module 1) */}
                  <Route path="/all-trains" element={<AllTrainsPage />} />

                  {/* 5. Train categories (Module 1) */}
                  <Route path="/train-categories" element={<TrainCategoriesPage />} />

                  {/* 6. Train live status (Module 7) */}
                  <Route path="/live-status" element={<TrainLiveStatusPage />} />
                  <Route path="/live-status/:trainNumber" element={<TrainLiveStatusPage />} />

                  {/* 7. Train route details & timetable (Module 2) */}
                  <Route path="/train-route" element={<TrainRoutePage />} />
                  <Route path="/trains/:trainNumber" element={<TrainRoutePage />} />
                  <Route path="/timetable" element={<TrainTimetablePage />} />

                  {/* 8. Station search & details (Module 3) */}
                  <Route path="/stations" element={<StationSearchPage />} />
                  <Route path="/stations/:code" element={<StationDetailsPage />} />

                  {/* 9. Interactive Railway map (Module 4) */}
                  <Route path="/railway-map" element={<RailwayMapPage />} />

                  {/* 10. Railway zones & divisions (Module 8) */}
                  <Route path="/railway-zones" element={<RailwayZonesPage />} />
                  <Route path="/railway-divisions" element={<RailwayDivisionsPage />} />

                  {/* 11. Station distances & chainage (Module 5) */}
                  <Route path="/railway-distances" element={<RailwayDistancesPage />} />

                  {/* 12. Railway operations & crossings (Module 9) */}
                  <Route path="/railway-operations" element={<RailwayOperationsPage />} />

                  {/* 13. Special trains (Module 1) */}
                  <Route path="/special-trains" element={<SpecialTrainsPage />} />

                  {/* 14. Data sources & registry (Module 10 & 12) */}
                  <Route path="/data-sources" element={<DataSourcesPage />} />

                  {/* 15. Train comparison */}
                  <Route path="/comparison" element={<TrainComparisonPage />} />

                  {/* 16. Authentication & User Profile */}
                  <Route path="/login" element={<LoginPage />} />
                  <Route path="/register" element={<RegisterPage />} />
                  <Route path="/profile" element={<UserProfilePage />} />

                  {/* 17. Admin dashboard & system status */}
                  <Route path="/admin" element={<AdminDashboardPage />} />
                  <Route path="/system-status" element={<SystemStatusPage />} />

                  {/* Fallback */}
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </main>
            </div>
            <Footer />
          </div>
        </ToastProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
