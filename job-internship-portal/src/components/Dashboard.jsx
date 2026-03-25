import React, { useEffect, useRef } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Briefcase, MapPin, DollarSign, ExternalLink } from 'lucide-react';
import gsap from 'gsap';

const data = [
    { name: 'Jan', applications: 4000, hires: 2400 },
    { name: 'Feb', applications: 3000, hires: 1398 },
    { name: 'Mar', applications: 2000, hires: 9800 },
    { name: 'Apr', applications: 2780, hires: 3908 },
    { name: 'May', applications: 1890, hires: 4800 },
    { name: 'Jun', applications: 2390, hires: 3800 },
    { name: 'Jul', applications: 3490, hires: 4300 },
];

const jobs = [
    { id: 1, title: 'Software Engineering Intern', company: 'TechCorp', location: 'San Francisco, CA', salary: '$8k - $10k/mo', type: 'Internship', color: 'var(--primary)' },
    { id: 2, title: 'Mechanical Design Engineer', company: 'InnovaAuto', location: 'Detroit, MI', salary: '$90k - $120k/yr', type: 'Full-time', color: 'var(--secondary)' },
    { id: 3, title: 'Data Science Intern', company: 'DataWiz', location: 'Remote', salary: '$6k - $8k/mo', type: 'Internship', color: 'var(--accent)' },
    { id: 4, title: 'Electrical Engineer', company: 'VoltDynamics', location: 'Austin, TX', salary: '$85k - $115k/yr', type: 'Full-time', color: 'var(--primary)' },
];

const Dashboard = () => {
    const dashboardRef = useRef(null);

    useEffect(() => {
        // Animation for job cards
        gsap.from('.job-card', {
            scrollTrigger: {
                trigger: dashboardRef.current,
                start: "top 80%"
            },
            y: 50,
            opacity: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: 'back.out(1.7)'
        });

        // Animation for chart container
        gsap.from('.chart-container', {
            scrollTrigger: {
                trigger: '.chart-container',
                start: "top 80%"
            },
            scale: 0.95,
            opacity: 0,
            duration: 1,
            ease: 'power3.out'
        });
    }, []);

    return (
        <div ref={dashboardRef} style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                <h2 style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '16px' }} className="gradient-text">Opportunities Board</h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>Find your next role and track hiring trends in real-time.</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px', marginBottom: '60px' }}>
                {jobs.map((job) => (
                    <div key={job.id} className="job-card glass-card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px', borderTop: `4px solid ${job.color}` }}>
                        <div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                <h3 style={{ fontSize: '1.2rem', fontWeight: 600, color: '#fff', margin: 0 }}>{job.title}</h3>
                                <span style={{ background: `${job.color}22`, color: job.color, padding: '4px 8px', borderRadius: '8px', fontSize: '0.8rem', fontWeight: 600 }}>{job.type}</span>
                            </div>
                            <p style={{ color: 'var(--text-muted)', margin: '8px 0 0 0', fontWeight: 500 }}>{job.company}</p>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#ccc', fontSize: '0.9rem' }}>
                                <MapPin size={16} color="var(--primary)" /> {job.location}
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#ccc', fontSize: '0.9rem' }}>
                                <DollarSign size={16} color="var(--secondary)" /> {job.salary}
                            </div>
                        </div>

                        <button className="btn-secondary" style={{ marginTop: 'auto', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', width: '100%' }}>
                            Apply Now <ExternalLink size={16} />
                        </button>
                    </div>
                ))}
            </div>

            <div className="chart-container glass-card" style={{ padding: '30px', marginBottom: '40px' }}>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '20px' }}>Engineering Hiring Trends</h3>
                <div style={{ height: '400px', width: '100%' }}>
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                            <defs>
                                <linearGradient id="colorApps" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.8} />
                                    <stop offset="95%" stopColor="var(--primary)" stopOpacity={0} />
                                </linearGradient>
                                <linearGradient id="colorHires" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="var(--secondary)" stopOpacity={0.8} />
                                    <stop offset="95%" stopColor="var(--secondary)" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                            <XAxis dataKey="name" stroke="var(--text-muted)" tick={{ fill: 'var(--text-muted)' }} />
                            <YAxis stroke="var(--text-muted)" tick={{ fill: 'var(--text-muted)' }} />
                            <Tooltip
                                contentStyle={{ backgroundColor: 'var(--bg-dark)', border: '1px solid var(--glass-border)', borderRadius: '12px', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }}
                                itemStyle={{ color: '#fff' }}
                            />
                            <Area type="monotone" dataKey="applications" stroke="var(--primary)" fillOpacity={1} fill="url(#colorApps)" />
                            <Area type="monotone" dataKey="hires" stroke="var(--secondary)" fillOpacity={1} fill="url(#colorHires)" />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
