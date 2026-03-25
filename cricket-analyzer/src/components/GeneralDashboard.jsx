import React from 'react';
import ComparisonDashboard from './ComparisonDashboard';
import StadiumAnalytics from './StadiumAnalytics';
import BowlerStats from './BowlerStats';
import { players, stadiums } from '../data/mockData';
import { TrendingUp, Award, MapPin, Target } from 'lucide-react';

const GeneralDashboard = ({ onTogglePlayer, selectedPlayers }) => {
  return (
    <div className="general-dashboard animate-fade-in">
      <div className="dashboard-intro">
        <h1 className="section-title">Global <span className="gradient-text">Cricket Analytics</span></h1>
        <p className="intro-text">Real-time performance metrics across all formats and venues.</p>
      </div>

      <div className="innovative-player-grid animate-fade-in">
        {players.map(player => (
          <div key={player.id} className={`player-card-innovative glass-card ${selectedPlayers.find(p => p.id === player.id) ? 'selected' : ''}`} onClick={() => onTogglePlayer(player)}>
            <div className="card-image-wrapper">
              <div className="abstract-avatar" style={{
                background: `linear-gradient(135deg, ${player.team === 'India' ? '#0038a8' : player.team === 'Australia' ? '#ffcd00' : '#4facfe'}, var(--accent))`
              }}>
                <span className="avatar-initials">{player.name.split(' ').map(n => n[0]).join('')}</span>
              </div>
              <div className="card-overlay">
                <div className="overlay-stats">
                  <div className="ov-stat">
                    <span>{player.formats.ODI.runs}</span>
                    <label>Runs</label>
                  </div>
                  <div className="ov-stat">
                    <span>{player.formats.ODI.avg}</span>
                    <label>Avg</label>
                  </div>
                </div>
              </div>
            </div>
            <div className="card-body-innovative">
              <div className="p-team-badge" style={{ backgroundColor: player.team === 'India' ? '#0038a8' : player.team === 'Australia' ? '#ffcd00' : '#4facfe' }}>
                {player.team}
              </div>
              <h3>{player.name}</h3>
              <p>{player.style} • {player.role}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="stats-grid">
        <div className="stats-card-main glass-card">
          <div className="card-top">
            <TrendingUp color="var(--primary)" />
            <h3>Batting Comparison (Top Performance)</h3>
          </div>
          <ComparisonDashboard
            allPlayers={players}
            selectedPlayers={selectedPlayers}
            onTogglePlayer={onTogglePlayer}
          />
        </div>

        <div className="stats-card-half glass-card">
          <div className="card-top">
            <Target color="var(--accent)" />
            <h3>Bowling Mastery</h3>
          </div>
          <BowlerStats players={players.filter(p => p.role === 'Bowler')} />
        </div>

        <div className="stats-card-half glass-card">
          <div className="card-top">
            <MapPin color="var(--secondary)" />
            <h3>Venue Insights</h3>
          </div>
          <StadiumAnalytics stadiums={stadiums} />
        </div>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        .general-dashboard {
          padding: 20px 0;
        }

        .dashboard-intro {
          text-align: center;
          margin-bottom: 50px;
        }

        .intro-text {
          color: var(--text-secondary);
          font-size: 1.1rem;
        }

        .stats-grid {
          display: flex;
          flex-direction: column;
          gap: 30px;
        }

        .innovative-player-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
          gap: 20px;
          margin-bottom: 50px;
        }

        .player-card-innovative {
          overflow: hidden;
          cursor: pointer;
          position: relative;
        }

        .player-card-innovative.selected {
          border-color: var(--primary);
          box-shadow: 0 0 15px rgba(0, 242, 254, 0.3);
        }

        .card-image-wrapper {
          position: relative;
          height: 200px;
          overflow: hidden;
        }

        .abstract-avatar {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: transform 0.5s ease;
        }

        .avatar-initials {
          font-size: 3.5rem;
          font-weight: 900;
          color: rgba(255, 255, 255, 0.4);
          letter-spacing: -2px;
        }

        .player-card-innovative:hover .abstract-avatar {
          transform: scale(1.1);
        }

        .card-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(0,0,0,0.8), transparent);
          opacity: 0;
          transition: opacity 0.3s ease;
          display: flex;
          align-items: flex-end;
          padding: 15px;
        }

        .player-card-innovative:hover .card-overlay {
          opacity: 1;
        }

        .overlay-stats {
          display: flex;
          gap: 20px;
          width: 100%;
        }

        .ov-stat {
          display: flex;
          flex-direction: column;
        }

        .ov-stat span {
          font-weight: 800;
          font-size: 1.1rem;
          color: var(--primary);
        }

        .ov-stat label {
          font-size: 0.65rem;
          text-transform: uppercase;
          color: var(--text-secondary);
        }

        .card-body-innovative {
          padding: 15px;
          position: relative;
        }

        .p-team-badge {
          position: absolute;
          top: -12px;
          right: 15px;
          padding: 4px 10px;
          border-radius: 6px;
          font-size: 0.7rem;
          font-weight: 800;
          color: white;
          text-transform: uppercase;
        }

        .card-body-innovative h3 {
          font-size: 1.1rem;
          margin-bottom: 2px;
        }

        .card-body-innovative p {
          font-size: 0.8rem;
          color: var(--text-secondary);
        }

        .card-top {
          display: flex;
          align-items: center;
          gap: 15px;
          margin-bottom: 20px;
          padding: 20px 20px 0;
        }

        .card-top h3 {
          font-size: 1.5rem;
        }

        .stats-card-main {
          padding-bottom: 30px;
        }

        .stats-card-half {
          padding-bottom: 30px;
        }

        /* Adjust nested component styles for dashboard view */
        .general-dashboard .section-title { display: none; }
        .general-dashboard .dashboard-controls { background: transparent; border: none; padding: 10px 20px; }
        .general-dashboard .main-dashboard-grid { grid-template-columns: 1fr; }
        .general-dashboard .players-list { display: none; }
        .general-dashboard .bowler-profile-grid { grid-template-columns: 1fr; }
      `}} />
    </div>
  );
};

export default GeneralDashboard;
