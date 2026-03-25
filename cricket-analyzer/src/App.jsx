import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import GeneralDashboard from './components/GeneralDashboard';
import ComparisonDashboard from './components/ComparisonDashboard';
import EnvironmentalAnalytics from './components/EnvironmentalAnalytics';
import StadiumAnalytics from './components/StadiumAnalytics';
import BowlerStats from './components/BowlerStats';
import { players, stadiums } from './data/mockData';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPlayers, setSelectedPlayers] = useState([players[0], players[1]]);

  const handleSearch = (query) => {
    setSearchQuery(query);
    if (query) {
      setActiveTab('comparison');
    }
  };

  const togglePlayerSelection = (player) => {
    setSelectedPlayers(prev =>
      prev.find(p => p.id === player.id)
        ? prev.filter(p => p.id !== player.id)
        : [...prev, player]
    );
  };

  return (
    <div className="app-container">
      <div className="light-leak leak-1"></div>
      <div className="light-leak leak-2"></div>
      <Navbar onSearch={handleSearch} activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="main-content">
        {activeTab === 'hero' && <Hero onExplore={() => setActiveTab('dashboard')} />}

        {activeTab === 'dashboard' && (
          <GeneralDashboard
            selectedPlayers={selectedPlayers}
            onTogglePlayer={togglePlayerSelection}
          />
        )}

        {activeTab === 'comparison' && (
          <ComparisonDashboard
            allPlayers={players}
            selectedPlayers={selectedPlayers}
            onTogglePlayer={togglePlayerSelection}
            initialSearch={searchQuery}
          />
        )}

        {activeTab === 'environment' && (
          <EnvironmentalAnalytics selectedPlayers={selectedPlayers} />
        )}

        {activeTab === 'stadiums' && <StadiumAnalytics stadiums={stadiums} players={players} />}

        {activeTab === 'bowlers' && <BowlerStats players={players.filter(p => p.role === 'Bowler')} />}
      </main>

      <footer className="footer glass-card">
        <p>© 2026 Cricket Analyzer Premium. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
