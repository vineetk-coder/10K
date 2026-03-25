import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ChevronRight, Zap } from 'lucide-react';

const Hero = () => {
    const containerRef = useRef(null);

    useEffect(() => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        tl.from('.hero-badge', { y: 20, opacity: 0, duration: 0.8, delay: 0.5 })
            .from('.hero-title-1', { y: 50, opacity: 0, duration: 0.8 }, "-=0.4")
            .from('.hero-title-2', { y: 50, opacity: 0, duration: 0.8 }, "-=0.6")
            .from('.hero-subtitle', { y: 30, opacity: 0, duration: 0.8 }, "-=0.6")
            .from('.hero-cta', { y: 30, opacity: 0, duration: 0.8, stagger: 0.2 }, "-=0.6")
            .from('.hero-stats', { y: 30, opacity: 0, duration: 0.8 }, "-=0.4");

        gsap.to('.pulse-icon', {
            scale: 1.2,
            opacity: 0.8,
            duration: 1.5,
            yoyo: true,
            repeat: -1,
            ease: 'sine.inOut'
        });
    }, []);

    return (
        <div ref={containerRef} style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
            padding: '0 20px',
            position: 'relative'
        }}>
            <div className="hero-badge glass-card floating" style={{
                padding: '8px 16px',
                borderRadius: '30px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                marginBottom: '30px',
                border: '1px solid var(--primary)'
            }}>
                <Zap className="pulse-icon" color="var(--primary)" size={16} />
                <span style={{ fontSize: '0.9rem', color: 'var(--primary)', fontWeight: 600 }}>New Internships Added Daily</span>
            </div>

            <h1 style={{ fontSize: 'clamp(3rem, 8vw, 6rem)', lineHeight: 1.1, margin: 0, fontWeight: 800, letterSpacing: '-0.02em' }}>
                <div className="hero-title-1">Launch Your</div>
                <div className="hero-title-2 gradient-text">Engineering Career</div>
            </h1>

            <p className="hero-subtitle" style={{
                marginTop: '24px',
                fontSize: 'clamp(1.1rem, 2vw, 1.4rem)',
                color: 'var(--text-muted)',
                maxWidth: '600px',
                lineHeight: 1.6
            }}>
                Discover premium jobs, internships, and dynamic visual analytics tailored exclusively for top-tier engineering students.
            </p>

            <div className="hero-cta" style={{ display: 'flex', gap: '20px', marginTop: '40px', flexWrap: 'wrap', justifyContent: 'center' }}>
                <a href="#dashboard" style={{ textDecoration: 'none' }}>
                    <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.2rem', padding: '16px 32px' }}>
                        Explore Opportunities
                        <ChevronRight size={24} />
                    </button></a>
                <a href="#login" style={{ textDecoration: 'none' }}>
                    <button className="glass-card" style={{
                        padding: '16px 32px',
                        background: 'rgba(255,255,255,0.05)',
                        color: '#fff',
                        border: '1px solid var(--glass-border)',
                        fontSize: '1.2rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                        borderRadius: '12px',
                        transition: 'all 0.3s ease'
                    }}>
                        Create Profile
                    </button></a>
            </div>

            <div className="hero-stats glass-card" style={{
                marginTop: '80px',
                display: 'flex',
                gap: '40px',
                padding: '20px 40px',
                justifyContent: 'center',
                flexWrap: 'wrap'
            }}>
                <div>
                    <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--primary)' }}>500+</div>
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Companies</div>
                </div>
                <div>
                    <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--secondary)' }}>10k+</div>
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Active Roles</div>
                </div>
                <div>
                    <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--accent)' }}>95%</div>
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Placement Rate</div>
                </div>
            </div>
        </div>
    );
};

export default Hero;
