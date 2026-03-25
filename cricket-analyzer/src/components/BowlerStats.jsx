import React, { useState } from 'react';
import {
    Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer,
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend
} from 'recharts';
import { Target, Zap, ShieldCheck, Activity } from 'lucide-react';

const BowlerStats = ({ players }) => {
    const [selectedBowler, setSelectedBowler] = useState(players[0]);

    const radarData = [
        { subject: 'Economy', A: 100 - (selectedBowler.formats.ODI.econ * 10), fullMark: 100 },
        { subject: 'Strike Rate', A: 100 - (selectedBowler.formats.ODI.avg / 2), fullMark: 100 },
        { subject: 'Wickets', A: (selectedBowler.formats.ODI.wickets / 2), fullMark: 100 },
        { subject: 'Control', A: 90, fullMark: 100 },
        { subject: 'Pressure', A: 85, fullMark: 100 },
    ];

    const trendData = selectedBowler.recentWickets?.map((w, i) => ({
        match: `Match ${i + 1}`,
        wickets: w
    })) || [];

    return (
        <div className="bowlers-container animate-fade-in">
            <h2 className="section-title">Bowling <span className="gradient-text">Precision</span></h2>

            <div className="bowler-selector-tray glass-card">
                {players.map(p => (
                    <button
                        key={p.id}
                        className={`bowler-button ${selectedBowler.id === p.id ? 'active' : ''}`}
                        onClick={() => setSelectedBowler(p)}
                    >
                        {p.name}
                    </button>
                ))}
            </div>

            <div className="bowler-profile-grid">
                <div className="bowler-info-card glass-card">
                    <div className="profile-top">
                        <img src={selectedBowler.imageUrl} alt={selectedBowler.name} className="profile-img" />
                        <div className="profile-text">
                            <h3>{selectedBowler.name}</h3>
                            <p className="team-tag">{selectedBowler.team}</p>
                        </div>
                    </div>

                    <div className="performance-badges">
                        <div className="badge">
                            <Target size={18} />
                            <span>{selectedBowler.formats.ODI.wickets} Wickets</span>
                        </div>
                        <div className="badge">
                            <Zap size={18} />
                            <span>{selectedBowler.formats.ODI.econ} Econ</span>
                        </div>
                        <div className="badge">
                            <ShieldCheck size={18} />
                            <span>{selectedBowler.formats.ODI.avg} Avg</span>
                        </div>
                    </div>

                    <div className="radar-wrapper">
                        <ResponsiveContainer width="100%" height={300}>
                            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                                <PolarGrid stroke="rgba(255,255,255,0.1)" />
                                <PolarAngleAxis dataKey="subject" tick={{ fill: 'var(--text-secondary)', fontSize: 10 }} />
                                <Radar
                                    name={selectedBowler.name}
                                    dataKey="A"
                                    stroke="var(--primary)"
                                    fill="var(--primary)"
                                    fillOpacity={0.6}
                                />
                            </RadarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="wickets-trend glass-card">
                    <h3>Recent Performance (Wickets)</h3>
                    <div className="line-chart-wrapper">
                        <ResponsiveContainer width="100%" height={300}>
                            <LineChart data={trendData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                                <XAxis
                                    dataKey="match"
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
                                        borderRadius: '12px'
                                    }}
                                />
                                <Line
                                    type="monotone"
                                    dataKey="wickets"
                                    stroke="var(--accent)"
                                    strokeWidth={3}
                                    dot={{ r: 6, fill: 'var(--accent)', strokeWidth: 2, stroke: '#fff' }}
                                    activeDot={{ r: 8 }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>

                    <div className="best-figure-box">
                        <Activity size={24} color="var(--primary)" />
                        <div>
                            <p className="best-label">Best Bowling Figure</p>
                            <p className="best-value">{selectedBowler.formats.ODI.best}</p>
                        </div>
                    </div>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
        .bowlers-container {
          padding-top: 20px;
        }

        .bowler-selector-tray {
          display: flex;
          gap: 15px;
          padding: 15px;
          margin-bottom: 30px;
          overflow-x: auto;
        }

        .bowler-button {
          background: var(--glass);
          border: 1px solid var(--glass-border);
          color: var(--text-secondary);
          padding: 10px 20px;
          border-radius: 10px;
          cursor: pointer;
          white-space: nowrap;
          transition: all 0.3s ease;
          font-weight: 600;
        }

        .bowler-button:hover, .bowler-button.active {
          background: var(--glass-border);
          color: var(--text-primary);
          border-color: var(--primary);
        }

        .bowler-button.active {
          color: var(--primary);
        }

        .bowler-profile-grid {
          display: grid;
          grid-template-columns: 400px 1fr;
          gap: 30px;
        }

        .bowler-info-card {
          padding: 30px;
          display: flex;
          flex-direction: column;
          gap: 25px;
        }

        .profile-top {
          display: flex;
          gap: 20px;
          align-items: center;
        }

        .profile-img {
          width: 80px;
          height: 80px;
          border-radius: 20px;
          background: var(--glass);
          border: 1px solid var(--glass-border);
        }

        .profile-text h3 {
          font-size: 1.5rem;
          margin-bottom: 5px;
        }

        .team-tag {
          font-size: 0.9rem;
          color: var(--text-secondary);
        }

        .performance-badges {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }

        .badge {
          display: flex;
          align-items: center;
          gap: 8px;
          background: var(--glass);
          padding: 8px 12px;
          border-radius: 8px;
          font-size: 0.85rem;
          color: var(--text-primary);
          border: 1px solid var(--glass-border);
        }

        .radar-wrapper {
          margin-top: 10px;
        }

        .wickets-trend {
          padding: 30px;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .wickets-trend h3 {
          font-size: 1.25rem;
        }

        .line-chart-wrapper {
          flex: 1;
        }

        .best-figure-box {
          background: var(--glass);
          padding: 24px;
          border-radius: 16px;
          display: flex;
          align-items: center;
          gap: 20px;
          border: 1px solid var(--glass-border);
        }

        .best-label {
          font-size: 0.75rem;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .best-value {
          font-size: 1.8rem;
          font-weight: 800;
          color: var(--primary);
        }

        @media (max-width: 1000px) {
          .bowler-profile-grid {
            grid-template-columns: 1fr;
          }
        }
      `}} />
        </div>
    );
};

export default BowlerStats;
