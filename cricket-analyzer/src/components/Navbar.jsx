import React, { useState } from 'react';
import { Search, Trophy, MapPin, Target, BarChart2, Cloud } from 'lucide-react';

const Navbar = ({ onSearch, activeTab, setActiveTab }) => {
  const [searchValue, setSearchValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(searchValue);
  };

  return (
    <nav className="navbar glass-card">
      <div className="nav-logo" onClick={() => setActiveTab('hero')}>
        <Trophy size={28} className="logo-icon" />
        <span className="logo-text gradient-text">CricketSense</span>
      </div>

      <div className="nav-links">
        <button
          className={`nav-item ${activeTab === 'hero' ? 'active' : ''}`}
          onClick={() => setActiveTab('hero')}
        >
          Home
        </button>
        <button
          className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}
          onClick={() => setActiveTab('dashboard')}
        >
          <Trophy size={18} />
          Dashboard
        </button>
        <button
          className={`nav-item ${activeTab === 'comparison' ? 'active' : ''}`}
          onClick={() => setActiveTab('comparison')}
        >
          <BarChart2 size={18} />
          Comparison
        </button>
        <button
          className={`nav-item ${activeTab === 'environment' ? 'active' : ''}`}
          onClick={() => setActiveTab('environment')}
        >
          <Cloud size={18} />
          Environment
        </button>
        <button
          className={`nav-item ${activeTab === 'stadiums' ? 'active' : ''}`}
          onClick={() => setActiveTab('stadiums')}
        >
          <MapPin size={18} />
          Stadiums
        </button>
        <button
          className={`nav-item ${activeTab === 'bowlers' ? 'active' : ''}`}
          onClick={() => setActiveTab('bowlers')}
        >
          <Target size={18} />
          Bowlers
        </button>
      </div>

      <form className="nav-search" onSubmit={handleSubmit}>
        <Search className="search-icon" size={20} />
        <input
          type="text"
          placeholder="Search player..."
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
        />
      </form>

      <style dangerouslySetInnerHTML={{
        __html: `
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          height: 70px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 5%;
          margin: 10px 2%;
          border-radius: 20px;
          z-index: 1000;
        }

        .nav-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          cursor: pointer;
        }

        .logo-text {
          font-size: 1.5rem;
          font-weight: 800;
          letter-spacing: -0.5px;
        }

        .logo-icon {
          color: var(--primary);
        }

        .nav-links {
          display: flex;
          gap: 20px;
        }

        .nav-item {
          background: transparent;
          border: none;
          color: var(--text-secondary);
          font-weight: 500;
          cursor: pointer;
          padding: 8px 16px;
          border-radius: 8px;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .nav-item:hover, .nav-item.active {
          color: var(--text-primary);
          background: var(--glass);
        }

        .nav-item.active {
          color: var(--primary);
        }

        .nav-search {
          display: flex;
          align-items: center;
          background: var(--glass);
          padding: 6px 15px;
          border-radius: 12px;
          border: 1px solid var(--glass-border);
          width: 250px;
        }

        .search-icon {
          color: var(--text-secondary);
          margin-right: 10px;
        }

        .nav-search input {
          background: transparent;
          border: none;
          color: var(--text-primary);
          outline: none;
          width: 100%;
        }

        @media (max-width: 900px) {
          .nav-links { display: none; }
          .nav-search { width: 150px; }
        }
      `}} />
    </nav>
  );
};

export default Navbar;
