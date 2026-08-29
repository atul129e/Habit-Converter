import React, { useState } from 'react';
import { TrackerProvider, useTracker } from './context/TrackerContext';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import CalendarPage from './pages/CalendarPage';
import GoalsPage from './pages/GoalsPage';
import StatisticsPage from './pages/StatisticsPage';
import ReportsPage from './pages/ReportsPage';
import SettingsPage from './pages/SettingsPage';

function AppContent() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const { setSelectedDate } = useTracker();

  const handleSelectDateFromCalendar = (dateStr) => {
    setSelectedDate(dateStr);
    setActiveTab('dashboard');
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        {activeTab === 'dashboard' && <Dashboard onNavigateToGoals={() => setActiveTab('goals')} />}
        {activeTab === 'calendar' && <CalendarPage onSelectDate={handleSelectDateFromCalendar} />}
        {activeTab === 'goals' && <GoalsPage />}
        {activeTab === 'statistics' && <StatisticsPage />}
        {activeTab === 'reports' && <ReportsPage />}
        {activeTab === 'settings' && <SettingsPage />}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <TrackerProvider>
      <AppContent />
    </TrackerProvider>
  );
}