import React, { useState } from 'react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
    Cell
} from 'recharts';
import { Cloud, Wind, Mountain, Zap } from 'lucide-react';

const EnvironmentalAnalytics = ({ selectedPlayers }) => {
    const [category, setCategory] = useState('pitch'); // 'pitch', 'weather', 'conditions'

    const categories = {
        pitch: ['Pace', 'Spin', 'Balanced'],
        weather: ['Sunny', 'Overcast', 'Rainy'],
        conditions: ['HighWind', 'Dew', 'Regular']
    };

    const getMetricLabel = (p) => p.role === 'Bowler' ? 'Wickets' : 'Runs';

    const chartData = categories[category].map(type => {
        const entry = { type };
        selectedPlayers.forEach(p => {
            const val = p.environmentalPerformance[category][type] || 0;
            entry[p.name] = val;
        });
        return entry;
    });

    const colors = ['#00f2fe', '#f093fb', '#4facfe', '#00ff88', '#ffea00'];

    return (
        <div className="environmental-dashboard animate-fade-in">
            <div className="env-header">
                <h2 className="section-title">Environmental <span className="gradient-text">Intelligence</span></h2>
                <p className="section-desc">Analyze how external factors impact performance efficiency.</p>
            </div>

            <div className="env-controls glass-card">
                <button
                    className={`env-tab ${category === 'pitch' ? 'active' : ''}`}
                    onClick={() => setCategory('pitch')}
                >
                    <Mountain size={18} /> Pitch Type
                </button>
                <button
                    className={`env-tab ${category === 'weather' ? 'active' : ''}`}
                    onClick={() => setCategory('weather')}
                >
                    <Cloud size={18} /> Weather
                </button>
                <button
                    className={`env-tab ${category === 'conditions' ? 'active' : ''}`}
                    onClick={() => setCategory('conditions')}
                >
                    <Wind size={18} /> Conditions
                </button>
            </div>

            <div className="env-main-grid">
                <div className="env-chart-container glass-card">
                    <h3>Performance Comparison: {category.charAt(0).toUpperCase() + category.slice(1)}</h3>
                    <div className="chart-wrapper">
                        <ResponsiveContainer width="100%" height={400}>
                            <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                                <XAxis dataKey="type" stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: 'rgba(10, 14, 20, 0.9)', border: '1px solid var(--glass-border)', borderRadius: '12px' }}
                                    itemStyle={{ fontSize: '12px' }}
                                />
                                <Legend />
                                {selectedPlayers.map((p, index) => (
                                    <Bar
                                        key={p.id}
                                        dataKey={p.name}
                                        name={`${p.name} (${getMetricLabel(p)})`}
                                        fill={colors[index % colors.length]}
                                        radius={[6, 6, 0, 0]}
                                        barSize={40}
                                    />
                                ))}
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="env-insights glass-card">
                    <div className="insight-header">
                        <Zap size={20} color="var(--primary)" />
                        <h3>Key Insights</h3>
                    </div>
                    <div className="insight-list">
                        {selectedPlayers.map(p => {
                            const stats = p.environmentalPerformance[category];
                            const bestType = Object.keys(stats).reduce((a, b) => stats[a] > stats[b] ? a : b);
                            return (
                                <div key={p.id} className="insight-item">
                                    <p className="p-name">{p.name}</p>
                                    <p className="p-insight">
                                        Elite performance in <strong>{bestType}</strong> conditions.
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
        .environmental-dashboard {
          padding: 20px 0;
        }

        .env-header {
          margin-bottom: 30px;
        }

        .section-desc {
          color: var(--text-secondary);
          margin-top: 5px;
        }

        .env-controls {
          display: flex;
          gap: 15px;
          padding: 10px;
          margin-bottom: 30px;
          width: fit-content;
        }

        .env-tab {
          background: transparent;
          border: none;
          color: var(--text-secondary);
          padding: 10px 20px;
          border-radius: 10px;
          cursor: pointer;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 10px;
          transition: all 0.3s ease;
        }

        .env-tab:hover {
          background: rgba(255,255,255,0.05);
        }

        .env-tab.active {
          background: var(--primary);
          color: #000;
        }

        .env-main-grid {
          display: grid;
          grid-template-columns: 1fr 300px;
          gap: 30px;
        }

        .env-chart-container {
          padding: 24px;
        }

        .env-chart-container h3 {
          margin-bottom: 30px;
          font-size: 1.2rem;
        }

        .env-insights {
          padding: 24px;
        }

        .insight-header {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 25px;
        }

        .insight-item {
          padding: 15px;
          border-left: 3px solid var(--primary);
          background: rgba(255,255,255,0.02);
          margin-bottom: 15px;
          border-radius: 0 8px 8px 0;
        }

        .insight-item .p-name {
          font-weight: 700;
          font-size: 0.9rem;
          margin-bottom: 4px;
        }

        .insight-item .p-insight {
          font-size: 0.85rem;
          color: var(--text-secondary);
        }

        @media (max-width: 1000px) {
          .env-main-grid {
            grid-template-columns: 1fr;
          }
        }
      `}} />
        </div>
    );
};

export default EnvironmentalAnalytics;
