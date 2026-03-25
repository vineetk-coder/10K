import React from 'react';
import { MapPin, Wind, Thermometer, Info } from 'lucide-react';

const StadiumAnalytics = ({ stadiums, players }) => {
  return (
    <div className="stadiums-container animate-fade-in">
      <h2 className="section-title">Global <span className="gradient-text">Venues</span></h2>

      <div className="stadiums-grid">
        {stadiums.map(stadium => {
          const venuePlayers = players.filter(p => p.venueStats[stadium.id])
            .sort((a, b) => b.venueStats[stadium.id].runs - a.venueStats[stadium.id].runs)
            .slice(0, 3);

          return (
            <div key={stadium.id} className="stadium-card glass-card">
              <div className="stadium-header">
                <div className="stadium-avatar">
                  <MapPin size={24} color="var(--primary)" />
                </div>
                <div className="stadium-title">
                  <h3>{stadium.name}</h3>
                  <p>{stadium.location}</p>
                </div>
              </div>

              <div className="stadium-stats">
                <div className="stat-chunk">
                  <p className="chunk-label">Avg. 1st Innings</p>
                  <p className="chunk-value">{stadium.stats.avgFirstInnings}</p>
                </div>
                <div className="stat-chunk">
                  <p className="chunk-label">Highest Score</p>
                  <p className="chunk-value" style={{ color: 'var(--success)' }}>{stadium.stats.highestScore}</p>
                </div>
                <div className="stat-chunk">
                  <p className="chunk-label">Matches</p>
                  <p className="chunk-value">{stadium.stats.totalMatches}</p>
                </div>
              </div>

              <div className="venue-top-players">
                <p className="v-label">Top Performers</p>
                <div className="v-list">
                  {venuePlayers.map(p => (
                    <div key={p.id} className="v-player">
                      <span className="v-name">{p.name}</span>
                      <span className="v-val">{p.venueStats[stadium.id].runs} R • {p.venueStats[stadium.id].wickets} W</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="stadium-footer">
                <div className="pitch-info">
                  <Wind size={16} />
                  <span>{stadium.stats.pitchType}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        .stadiums-container {
          padding-top: 20px;
        }

        .stadiums-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
          gap: 30px;
        }

        .stadium-card {
          padding: 30px;
          display: flex;
          flex-direction: column;
          gap: 25px;
        }

        .stadium-header {
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .stadium-avatar {
          width: 60px;
          height: 60px;
          background: var(--glass);
          border-radius: 15px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid var(--glass-border);
        }

        .stadium-title h3 {
          font-size: 1.4rem;
          margin-bottom: 4px;
        }

        .stadium-title p {
          color: var(--text-secondary);
          font-size: 0.9rem;
        }

        .stadium-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          background: rgba(255,255,255,0.03);
          border-radius: 12px;
          padding: 20px;
          text-align: center;
        }

        .chunk-label {
          font-size: 0.7rem;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 5px;
        }

        .chunk-value {
          font-size: 1.5rem;
          font-weight: 800;
        }

        .text-success {
          color: var(--success);
        }

        .stadium-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .venue-top-players {
          padding-top: 15px;
          border-top: 1px solid var(--glass-border);
        }

        .v-label {
          font-size: 0.75rem;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 12px;
        }

        .v-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .v-player {
          display: flex;
          justify-content: space-between;
          font-size: 0.9rem;
          background: rgba(255,255,255,0.02);
          padding: 8px 12px;
          border-radius: 6px;
        }

        .v-name {
          font-weight: 600;
        }

        .v-val {
          color: var(--primary);
          font-family: monospace;
          font-size: 0.8rem;
        }

        .pitch-info {
          display: flex;
          align-items: center;
          gap: 8px;
          color: var(--accent);
          font-size: 0.9rem;
          font-weight: 600;
        }

        .details-btn {
          background: transparent;
          border: 1px solid var(--glass-border);
          color: var(--text-primary);
          padding: 8px 16px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          gap: 8px;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .details-btn:hover {
          background: var(--glass);
          border-color: var(--primary);
        }

        @media (max-width: 600px) {
          .stadiums-grid {
            grid-template-columns: 1fr;
          }
        }
      `}} />
    </div>
  );
};

export default StadiumAnalytics;
