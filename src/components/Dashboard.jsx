import { CloudRain, Thermometer, Wind, Droplets, ExternalLink } from 'lucide-react';
import { DualText } from '../App';

export const Dashboard = () => {
    const schemes = [
        {
            title: "Pradhan Mantri Fasal Bima Yojana (PMFBY)",
            desc: "Provides insurance coverage and financial support to farmers in the event of failure of any of the notified crops.",
            deadline: "Apply by: 30th Nov",
            link: "https://pmfby.gov.in/"
        },
        {
            title: "Soil Health Card Scheme",
            desc: "Assists State Governments to issue Soil Health Cards to all farmers in the country.",
            deadline: "Open all year",
            link: "https://www.soilhealth.dac.gov.in/"
        },
        {
            title: "PM-Kisan Samman Nidhi",
            desc: "Under the scheme an income support of 6,000/- per year in three equal installments will be provided.",
            deadline: "Ongoing",
            link: "https://pmkisan.gov.in/"
        }
    ];

    return (
        <div className="animate-fade-in" style={{ padding: '2rem' }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '2rem', textAlign: 'left' }}>
                <DualText english="Your Farm Dashboard" id="dash_title" />
            </h2>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
                {/* Weather Card */}
                <div className="glass-panel" style={{ padding: '1.5rem', background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.2), rgba(30, 41, 59, 0.7))' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                        <h3 style={{ margin: 0 }}><DualText english="Weather Today" id="dash_weather" /></h3>
                        <span style={{ fontSize: '0.9rem', opacity: 0.7 }}>📍 Pune, MH</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                        <CloudRain size={48} color="#60a5fa" />
                        <div>
                            <div style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>28°C</div>
                            <div style={{ color: '#94a3b8' }}>Scattered Showers</div>
                        </div>
                    </div>
                </div>

                {/* Soil Card */}
                <div className="glass-panel" style={{ padding: '1.5rem', background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.2), rgba(30, 41, 59, 0.7))' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                        <h3 style={{ margin: 0 }}><DualText english="Soil Health" id="dash_soil" /></h3>
                        <span style={{ fontSize: '0.9rem', opacity: 0.7 }}>Last updated: 2 days ago</span>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <SoilStat label="Nitrogen (N)" value="Medium" color="#fbbf24" />
                        <SoilStat label="Phosphorus (P)" value="High" color="#10b981" />
                        <SoilStat label="Potassium (K)" value="Low" color="#ef4444" />
                        <SoilStat label="pH Level" value="6.5" color="#60a5fa" />
                    </div>
                </div>
            </div>

            <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', textAlign: 'left' }}>
                <DualText english="Recommended Schemes" id="dash_schemes" />
            </h2>
            <div style={{ display: 'grid', gap: '1rem' }}>
                {schemes.map((scheme, index) => (
                    <SchemeCard
                        key={index}
                        title={scheme.title}
                        desc={scheme.desc}
                        deadline={scheme.deadline}
                        link={scheme.link}
                    />
                ))}
            </div>
        </div>
    );
};

const SoilStat = ({ label, value, color }) => (
    <div style={{ background: 'rgba(255,255,255,0.05)', padding: '0.75rem', borderRadius: '8px', textAlign: 'left' }}>
        <div style={{ fontSize: '0.8rem', color: '#94a3b8', marginBottom: '0.25rem' }}>{label}</div>
        <div style={{ color: color, fontWeight: 'bold' }}>{value}</div>
    </div>
);

const SchemeCard = ({ title, desc, deadline, link }) => (
    <div className="glass-panel" style={{ padding: '1.5rem', textAlign: 'left', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
        <div>
            <h3 style={{ margin: '0 0 0.5rem 0', color: '#f8fafc' }}>{title}</h3>
            <p style={{ margin: '0 0 0.5rem 0', color: '#94a3b8', maxWidth: '800px' }}>{desc}</p>
            <div style={{ fontSize: '0.85rem', color: '#fbbf24', fontWeight: 'bold' }}>{deadline}</div>
        </div>
        <button
            onClick={() => window.open(link, '_blank')}
            className="btn-primary"
            style={{ padding: '0.6rem 1rem', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.5rem', whiteSpace: 'nowrap' }}
        >
            <DualText english="View Details" id="view_details" style={{ alignItems: 'center' }} /> <ExternalLink size={16} />
        </button>
    </div>
);
