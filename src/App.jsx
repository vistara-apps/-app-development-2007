import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppShell } from './components/AppShell';
import { Dashboard } from './pages/Dashboard';
import { WeekPlanner } from './pages/WeekPlanner';
import { Analytics } from './pages/Analytics';
import { Settings } from './pages/Settings';
import { Onboarding } from './pages/Onboarding';
import { useAuthStore } from './store/authStore';

function App() {
  const { isAuthenticated } = useAuthStore();

  return (
    <Router>
      <div className="min-h-screen gradient-bg">
        {!isAuthenticated ? (
          <Onboarding />
        ) : (
          <AppShell>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/planner" element={<WeekPlanner />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </AppShell>
        )}
      </div>
    </Router>
  );
}

export default App;