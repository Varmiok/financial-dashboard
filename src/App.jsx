import React, { useState } from 'react';
import Dashboard from './components/Dashboard';
import Sidebar from './components/Sidebar';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="flex-1 p-6 overflow-y-auto">
        {activeTab === 'dashboard' && <Dashboard />}
        {activeTab === 'settings' && <div>⚙️ Panel ustawień</div>}
        {activeTab === 'template' && <div>📄 Szablony</div>}
      </main>
    </div>
  );
}
