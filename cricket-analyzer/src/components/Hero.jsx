import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Play, TrendingUp, Users, Shield } from 'lucide-react';

const Hero = ({ onExplore }) => {
  const heroRef = useRef(null);
  const textRef = useRef(null);
  const cardsRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance animations
      gsap.from(textRef.current.children, {
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power4.out"
      });

      gsap.from(".hero-card", {
        scale: 0.8,
        opacity: 0,
        duration: 1.2,
        stagger: 0.1,
        delay: 0.5,
        ease: "back.out(1.7)"
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="hero-section" ref={heroRef}>
      <div className="hero-content" ref={textRef}>
        <h1 className="hero-title">
          Master the Game with <br />
          <span className="gradient-text">Cricket Intelligence</span>
        </h1>
        <p className="hero-subtitle">
          Data-driven insights, player comparisons, and stadium analytics.
          The ultimate companion for every cricket enthusiast.
        </p>
        <div className="hero-btns">
          <button className="btn-primary" onClick={onExplore}>
            <Play size={18} fill="currentColor" />
            Start Analysis
          </button>
          <button className="btn-secondary">
            Watch Tutorial
          </button>
        </div>
      </div>

      <div className="hero-visual" ref={cardsRef}>
        <div className="hero-card glass-card">
          <TrendingUp className="card-icon" color="#00f2fe" />
          <h3>Real-time Stats</h3>
          <p>Live analysis of player performance across formats.</p>
        </div>
        <div className="hero-card glass-card">
          <Users className="card-icon" color="#4facfe" />
          <h3>Player Duel</h3>
          <p>Side-by-side run and wicket comparison charts.</p>
        </div>
        <div className="hero-card glass-card">
          <Shield className="card-icon" color="#f093fb" />
          <h3>Venue Insights</h3>
          <p>Pitch reports and stadium historical data.</p>
        </div>
      </div>

      <div className="hero-stats-preview animate-fade-in">
        <div className="preview-header">
          <h3 className="gradient-text">Featured Stats</h3>
          <p>Quick glance at current leaders</p>
        </div>
        <div className="stats-strips">
          <div className="stat-strip glass-card">
            <span className="strip-rank">#1</span>
            <span className="strip-name">Virat Kohli</span>
            <span className="strip-val">13,848 Runs</span>
          </div>
          <div className="stat-strip glass-card">
            <span className="strip-rank">#2</span>
            <span className="strip-name">Steve Smith</span>
            <span className="strip-val">9,685 Runs</span>
          </div>
          <div className="stat-strip glass-card">
            <span className="strip-rank">#3</span>
            <span className="strip-name">Babar Azam</span>
            <span className="strip-val">5,729 Runs</span>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        .hero-section {
          display: flex;
          align-items: center;
          justify-content: space-between;
          min-height: calc(80vh - 80px);
          gap: 60px;
        }

        .hero-content {
          flex: 1;
        }

        .hero-title {
          font-size: 4rem;
          line-height: 1.1;
          margin-bottom: 24px;
          font-weight: 900;
        }

        .hero-subtitle {
          font-size: 1.25rem;
          color: var(--text-secondary);
          margin-bottom: 32px;
          max-width: 600px;
          line-height: 1.6;
        }

        .hero-btns {
          display: flex;
          gap: 16px;
        }

        .btn-secondary {
          background: var(--glass);
          color: var(--text-primary);
          border: 1px solid var(--glass-border);
          padding: 10px 24px;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .btn-secondary:hover {
          background: var(--glass-border);
        }

        .hero-visual {
          flex: 1;
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
        }

        .hero-card {
          padding: 30px;
          text-align: left;
        }

        .hero-card:nth-child(3) {
          grid-column: span 2;
        }

        .card-icon {
          margin-bottom: 20px;
          width: 40px;
          height: 40px;
        }

        .hero-card h3 {
          margin-bottom: 12px;
          font-size: 1.3rem;
        }

        .hero-card p {
          color: var(--text-secondary);
          font-size: 0.95rem;
          line-height: 1.5;
        }

        @media (max-width: 1100px) {
          .hero-section {
            flex-direction: column;
            text-align: center;
            padding-top: 40px;
          }
          .hero-content {
            display: flex;
            flex-direction: column;
            align-items: center;
          }
          .hero-title { font-size: 3rem; }
          .hero-visual { width: 100%; }
        }

        .hero-stats-preview {
          margin-top: 80px;
          width: 100%;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .preview-header {
          text-align: left;
        }

        .preview-header h3 {
          font-size: 1.8rem;
          margin-bottom: 5px;
        }

        .preview-header p {
          color: var(--text-secondary);
          font-size: 0.9rem;
        }

        .stats-strips {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        .stat-strip {
          padding: 15px 25px;
          display: flex;
          align-items: center;
          gap: 15px;
        }

        .strip-rank {
          font-weight: 900;
          color: var(--primary);
          font-size: 1.2rem;
          opacity: 0.5;
        }

        .strip-name {
          font-weight: 600;
          flex: 1;
        }

        .strip-val {
          font-family: monospace;
          color: var(--secondary);
          font-weight: 700;
        }

        @media (max-width: 900px) {
          .stats-strips {
            grid-template-columns: 1fr;
          }
        }
      `}} />
    </div>
  );
};

export default Hero;
