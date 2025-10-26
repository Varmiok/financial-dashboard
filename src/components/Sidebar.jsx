import React from 'react';

export default function Sidebar({ activeTab, setActiveTab }) {
  const tabs = [
    { key: 'dashboard', label: '📊 Dashboard' },
    { key: 'template', label: '📄 Szablony' },
    { key: 'settings', label: '⚙️ Ustawienia' },
  ];

  return (
    <aside className="w-64 bg-blue-900 text-white flex flex-col p-4 space-y-3">
      {tabs.map(tab => (
        <button
          key={tab.key}
          className={`text-left p-2 rounded-lg transition ${
            activeTab === tab.key ? 'bg-blue-700' : 'hover:bg-blue-800'
          }`}
          onClick={() => setActiveTab(tab.key)}
        >
          {tab.label}
        </button>
      ))}
    </aside>
  );
}
