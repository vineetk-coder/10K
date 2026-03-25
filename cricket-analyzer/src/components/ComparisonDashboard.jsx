import React, { useState, useEffect } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  Cell
} from 'recharts';
import { UserPlus, UserMinus, Filter } from 'lucide-react';

const ComparisonDashboard = ({ allPlayers, selectedPlayers, onTogglePlayer, initialSearch }) => {
  const [format, setFormat] = useState('ODI');
  const [searchQuery, setSearchQuery] = useState(initialSearch || '');

  const filteredPlayers = allPlayers.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.team.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const chartData = selectedPlayers.map(p => ({
    name: p.name,
    runs: p.formats[format]?.runs || 0,
    avg: p.formats[format]?.avg || 0,
    team: p.team
  }));

  const colors = ['#00f2fe', '#4facfe', '#f093fb', '#00e676', '#ffea00'];

  return (
    <div className="dashboard-container animate-fade-in">
      <h2 className="section-title">Player <span className="gradient-text">Comparison</span></h2>

      <div className="global-overview-grid animate-fade-in">
        <div className="overview-card glass-card">
          <p className="ov-label">Top Format</p>
          <p className="ov-value">ODI</p>
          <p className="ov-sub">Highest engagement</p>
        </div>
        <div className="overview-card glass-card">
          <p className="ov-label">Total Selected</p>
          <p className="ov-value">{selectedPlayers.length}</p>
          <p className="ov-sub">Players in comparison</p>
        </div>
        <div className="overview-card glass-card">
          <p className="ov-label">Active Stadium</p>
          <p className="ov-value">Eden Gardens</p>
          <p className="ov-sub">Most analyzed</p>
        </div>
      </div>

      <div className="dashboard-controls glass-card">
        <div className="search-filter">
          <input
            type="text"
            placeholder="Find players to compare..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="format-toggles">
          {['Test', 'ODI', 'T20'].map(f => (
            <button
              key={f}
              className={`format-btn ${format === f ? 'active' : ''}`}
              onClick={() => setFormat(f)}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="main-dashboard-grid">
        <div className="players-list glass-card">
          <h3>Squad Selection</h3>
          <div className="scroll-area">
            {filteredPlayers.map(player => {
              const isSelected = selectedPlayers.find(p => p.id === player.id);
              return (
                <div key={player.id} className={`player-item ${isSelected ? 'selected' : ''}`}>
                  <div className="player-info">
                    <div className="player-thumb-abstract" style={{
                      background: `linear-gradient(135deg, ${player.team === 'India' ? '#0038a8' : player.team === 'Australia' ? '#ffcd00' : '#4facfe'}, var(--accent))`
                    }}>
                      {player.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <p className="p-name">{player.name}</p>
                      <p className="p-meta">{player.team} • {player.role}</p>
                    </div>
                  </div>
                  <button
                    className="select-btn"
                    onClick={() => onTogglePlayer(player)}
                  >
                    {isSelected ? <UserMinus size={18} /> : <UserPlus size={18} />}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        <div className="charts-view glass-card">
          {selectedPlayers.length > 0 ? (
            <>
              <h3>{format} Runs Comparison</h3>
              <div className="chart-wrapper">
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                    <XAxis
                      dataKey="name"
                      stroke="var(--text-secondary)"
                      fontSize={12}
                      tickLine={false}
                      axisLine={false}
                    />
                    <YAxis
                      stroke="var(--text-secondary)"
                      fontSize={12}
                      tickLine={false}
                      axisLine={false}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'rgba(10, 14, 20, 0.95)',
                        border: '1px solid var(--glass-border)',
                        borderRadius: '12px',
                        backdropFilter: 'blur(10px)'
                      }}
                      itemStyle={{ color: '#fff' }}
                    />
                    <Bar dataKey="runs" radius={[8, 8, 0, 0]}>
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="stats-cards-grid">
                {selectedPlayers.map((p, i) => (
                  <div key={p.id} className="mini-stat-card glass-card">
                    <div className="stat-header" style={{ borderLeft: `4px solid ${colors[i % colors.length]}` }}>
                      <p className="p-avg-val">{p.formats[format]?.avg || 0}</p>
                      <p className="p-avg-label">AVG</p>
                    </div>
                    <p className="p-stat-name">{p.name}</p>
                    <p className="p-stat-role">{p.team}</p>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="empty-state">
              <BarChart2 size={64} className="empty-icon" />
              <p>Select players from the list to begin comparison</p>
            </div>
          )}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        .dashboard-container {
          padding-top: 20px;
        }

        .global-overview-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
          margin-bottom: 30px;
        }

        .overview-card {
          padding: 24px;
          text-align: center;
        }

        .ov-label {
          font-size: 0.75rem;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 8px;
        }

        .ov-value {
          font-size: 2rem;
          font-weight: 800;
          color: var(--primary);
        }

        .ov-sub {
          font-size: 0.8rem;
          color: var(--text-secondary);
          margin-top: 5px;
        }

        .dashboard-controls {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 20px;
          margin-bottom: 30px;
          flex-wrap: wrap;
          gap: 20px;
        }

        .search-filter input {
          background: var(--glass);
          border: 1px solid var(--glass-border);
          padding: 10px 20px;
          border-radius: 10px;
          color: white;
          width: 300px;
          outline: none;
        }

        .format-toggles {
          display: flex;
          background: var(--glass);
          padding: 5px;
          border-radius: 12px;
          gap: 5px;
        }

        .format-btn {
          background: transparent;
          border: none;
          color: var(--text-secondary);
          padding: 8px 24px;
          border-radius: 8px;
          cursor: pointer;
          font-weight: 600;
          transition: all 0.3s ease;
        }

        .format-btn.active {
          background: var(--primary);
          color: #000;
        }

        .main-dashboard-grid {
          display: grid;
          grid-template-columns: 350px 1fr;
          gap: 30px;
        }

        .players-list {
          padding: 24px;
          height: fit-content;
        }

        .players-list h3 {
          margin-bottom: 20px;
          font-size: 1.2rem;
          color: var(--text-primary);
        }

        .scroll-area {
          max-height: 500px;
          overflow-y: auto;
          padding-right: 10px;
        }

        .player-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 12px;
          border-radius: 12px;
          margin-bottom: 10px;
          transition: all 0.3s ease;
          background: rgba(255,255,255,0.02);
        }

        .player-item:hover {
          background: rgba(255,255,255,0.05);
        }

        .player-item.selected {
          border: 1px solid var(--primary);
          background: rgba(0, 242, 254, 0.05);
        }

        .player-info {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .player-thumb-abstract {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
          font-size: 0.8rem;
          color: rgba(255, 255, 255, 0.4);
          background: var(--glass-border);
        }

        .p-name {
          font-weight: 600;
          font-size: 0.95rem;
        }

        .p-meta {
          font-size: 0.8rem;
          color: var(--text-secondary);
        }

        .select-btn {
          background: var(--glass);
          border: 1px solid var(--glass-border);
          width: 36px;
          height: 36px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          color: var(--text-secondary);
          transition: all 0.3s ease;
        }

        .player-item.selected .select-btn {
          border-color: var(--primary);
          color: var(--primary);
        }

        .charts-view {
          padding: 30px;
          min-height: 600px;
          display: flex;
          flex-direction: column;
        }

        .charts-view h3 {
          margin-bottom: 30px;
          font-size: 1.5rem;
        }

        .chart-wrapper {
          flex: 1;
          margin-bottom: 30px;
        }

        .stats-cards-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
          gap: 20px;
        }

        .mini-stat-card {
          padding: 20px;
        }

        .stat-header {
          padding-left: 15px;
          margin-bottom: 10px;
        }

        .p-avg-val {
          font-size: 1.8rem;
          font-weight: 800;
          line-height: 1;
        }

        .p-avg-label {
          font-size: 0.7rem;
          color: var(--text-secondary);
          letter-spacing: 1px;
        }

        .p-stat-name {
          font-weight: 600;
          font-size: 0.9rem;
        }

        .p-stat-role {
          font-size: 0.75rem;
          color: var(--text-secondary);
        }

        .empty-state {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          color: var(--text-secondary);
          gap: 20px;
        }

        .empty-icon {
          opacity: 0.2;
        }

        @media (max-width: 1100px) {
          .main-dashboard-grid {
            grid-template-columns: 1fr;
          }
        }
      `}} />
    </div>
  );
};

export default ComparisonDashboard;
