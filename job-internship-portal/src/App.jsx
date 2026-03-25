import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Dashboard from './components/Dashboard';
import Login from './components/Login';
import gsap from 'gsap';

function App() {
  useEffect(() => {
    // Reveal animation for blobs
    gsap.from('.blob', {
      opacity: 0,
      duration: 2,
      stagger: 0.5,
      ease: 'power2.out'
    });
  }, []);

  return (
    <div className="app-container">
      <div className="blob blob-1"></div>
      <div className="blob blob-2"></div>

      <Navbar />

      <main>
        <section id="home">
          <Hero />
        </section>

        <section id="dashboard" style={{ padding: '80px 20px' }}>
          <Dashboard />
        </section>

        <section id="login" style={{ padding: '80px 20px' }}>
          <Login />
        </section>
      </main>

      <footer style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
        <p>© 2026 Engineering Job Portal. Designed for Students.</p>
      </footer>
    </div>
  );
}

export default App;
