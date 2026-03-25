import React, { useEffect, useRef } from 'react';
import { Briefcase, User, Menu } from 'lucide-react';
import gsap from 'gsap';

const Navbar = () => {
    const navRef = useRef(null);

    useEffect(() => {
        gsap.from(navRef.current, {
            y: -100,
            opacity: 0,
            duration: 1,
            ease: 'power3.out'
        });

        // Hover animations for links
        const links = navRef.current.querySelectorAll('.nav-link');
        links.forEach(link => {
            link.addEventListener('mouseenter', () => {
                gsap.to(link, { scale: 1.1, color: 'var(--primary)', duration: 0.2 });
            });
            link.addEventListener('mouseleave', () => {
                gsap.to(link, { scale: 1, color: 'var(--text-main)', duration: 0.2 });
            });
        });
    }, []);

    return (
        <nav ref={navRef} className="glass-card" style={{
            position: 'fixed',
            top: '20px',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '90%',
            maxWidth: '1200px',
            padding: '15px 30px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            zIndex: 1000
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Briefcase color="var(--primary)" size={32} />
                <h1 style={{ fontSize: '1.5rem', fontWeight: 800, margin: 0 }} className="gradient-text">
                    EngiNexus
                </h1>
            </div>

            <div style={{ display: 'flex', gap: '30px', alignItems: 'center' }}>
                <div className="nav-links" style={{ display: 'flex', gap: '20px' }}>
                    <a href="#home" className="nav-link" style={{ cursor: 'pointer', textDecoration: 'none', color: 'var(--text-main)', fontWeight: 600 }}>Home</a>
                    <a href="#dashboard" className="nav-link" style={{ cursor: 'pointer', textDecoration: 'none', color: 'var(--text-main)', fontWeight: 600 }}>Jobs & Internships</a>
                </div>

                <div style={{ display: 'flex', gap: '15px' }}>
                    <a href="#login" style={{ textDecoration: 'none' }}>
                        <button className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px' }}>
                            <User size={18} />
                            Login
                        </button>
                    </a>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
