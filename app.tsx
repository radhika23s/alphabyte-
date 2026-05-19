import React, { useState, useEffect } from 'react';
import { UserRole, User, Event, ParticipationRecord, EventStatus } from './types';
import { CURRENT_USER, MOCK_EVENTS, MOCK_PARTICIPATION } from './constants';
import Sidebar from './components/Sidebar';
import Dashboard from './views/Dashboard';
import EventManagement from './views/EventManagament';
import StudentProfile from './views/StudentProfile';
import ParticipationAnalytics from './views/ParticipationAnalytics';
import TopBar from './components/TopBar';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [user, setUser] = useState<User>(CURRENT_USER);
  const [events, setEvents] = useState<Event[]>(MOCK_EVENTS);
  const [participation, setParticipation] = useState<ParticipationRecord[]>(MOCK_PARTICIPATION);

  // Persistence/Lifecycle logic could be added here
  
  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard events={events} participation={participation} user={user} />;
      case 'events':
        return <EventManagement events={events} setEvents={setEvents} participation={participation} setParticipation={setParticipation} user={user} />;
      case 'profile':
        return <StudentProfile events={events} participation={participation} user={user} />;
      case 'analytics':
        return <ParticipationAnalytics events={events} participation={participation} />;
      default:
        return <Dashboard events={events} participation={participation} user={user} />;
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-800">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} user={user} />
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        <TopBar user={user} setUser={setUser} />
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default App;
