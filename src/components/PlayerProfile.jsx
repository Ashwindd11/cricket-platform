import { useState } from 'react';
import { player } from '../data/sampleData';
import ProfileTab from './ProfileTab';
import StatisticsTab from './StatisticsTab';
import AIAnalysisTab from './AIAnalysisTab';

const tabs = [
  { id: 'profile', label: 'Profile' },
  { id: 'statistics', label: 'Statistics' },
  { id: 'ai', label: 'AI Analysis' },
];

export default function PlayerProfile() {
  const [activeTab, setActiveTab] = useState('profile');

  return (
    <div className="container py-4">
      <h2>{player.name}</h2>

      <ul className="nav nav-tabs mb-3">
        {tabs.map((tab) => (
          <li className="nav-item" key={tab.id}>
            <button
              className={`nav-link ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          </li>
        ))}
      </ul>

      {activeTab === 'profile' && <ProfileTab />}
      {activeTab === 'statistics' && <StatisticsTab />}
      {activeTab === 'ai' && <AIAnalysisTab />}
    </div>
  );
}