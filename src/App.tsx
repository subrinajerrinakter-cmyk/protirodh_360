import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { SessionProvider, useSession } from './state/session';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { WeatherCamouflage } from './components/WeatherCamouflage';

// Pages
import { Home } from './pages/Home';
import { Detect } from './pages/Detect';
import { Timeline } from './pages/Timeline';
import { Respond } from './pages/Respond';
import { Plan } from './pages/Plan';
import { Shield } from './pages/Shield';
import { Academy } from './pages/Academy';
import { Bystander } from './pages/Bystander';
import { Support } from './pages/Support';
import { Report } from './pages/Report';
import { Vault } from './pages/Vault';
import { Rights } from './pages/Rights';
import { Privacy } from './pages/Privacy';
import { About } from './pages/About';

const AppContent: React.FC = () => {
  const { isCamouflageMode } = useSession();

  // If camouflage mode is activated, display the harmless Weather App Decoy
  if (isCamouflageMode) {
    return <WeatherCamouflage />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-brand-cream text-brand-slate">
      {/* Top navigation header */}
      <Navbar />

      {/* Page Routing */}
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/detect" element={<Detect />} />
          <Route path="/timeline" element={<Timeline />} />
          <Route path="/respond" element={<Respond />} />
          <Route path="/plan" element={<Plan />} />
          <Route path="/shield" element={<Shield />} />
          <Route path="/academy" element={<Academy />} />
          <Route path="/bystander" element={<Bystander />} />
          <Route path="/support" element={<Support />} />
          <Route path="/report" element={<Report />} />
          <Route path="/vault" element={<Vault />} />
          <Route path="/rights" element={<Rights />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/about" element={<About />} />
          <Route path="/weather" element={<WeatherCamouflage />} />
          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <SessionProvider>
      <Router>
        <AppContent />
      </Router>
    </SessionProvider>
  );
};

export default App;
