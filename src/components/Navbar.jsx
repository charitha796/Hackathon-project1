import { useLanguage, DualText } from '../App';
import { languages } from '../utils/translations';
import { Languages } from 'lucide-react';

export const Navbar = ({ setCurrentPage }) => {
    const { lang, setLang } = useLanguage();

    return (
        <nav className="glass-panel" style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '0.75rem 2rem',
            margin: '1rem',
            position: 'sticky',
            top: '1rem',
            zIndex: 100,
            gap: '1rem',
            flexWrap: 'wrap'
        }}>
            <div
                onClick={() => setCurrentPage('home')}
                style={{
                    cursor: 'pointer',
                    fontSize: '1.5rem',
                    fontWeight: 'bold',
                    background: 'linear-gradient(to right, #10b981, #3b82f6)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                }}
            >
                🌾 KrishiSahay
            </div>

            <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                <button
                    onClick={() => setCurrentPage('chat')}
                    style={{ background: 'transparent', border: 'none', color: '#e2e8f0', cursor: 'pointer', fontSize: '1rem', textAlign: 'left' }}
                >
                    <DualText english="Ask AI" id="nav_ask_ai" />
                </button>
                <button
                    onClick={() => setCurrentPage('dashboard')}
                    style={{ background: 'transparent', border: 'none', color: '#e2e8f0', cursor: 'pointer', fontSize: '1rem', textAlign: 'left' }}
                >
                    <DualText english="Dashboard" id="nav_dashboard" />
                </button>
                <button
                    onClick={() => setCurrentPage('forum')}
                    style={{ background: 'transparent', border: 'none', color: '#e2e8f0', cursor: 'pointer', fontSize: '1rem', textAlign: 'left' }}
                >
                    <DualText english="Forum" id="nav_forum" />
                </button>
                <button
                    onClick={() => setCurrentPage('marketplace')}
                    style={{ background: 'transparent', border: 'none', color: '#e2e8f0', cursor: 'pointer', fontSize: '1rem', textAlign: 'left' }}
                >
                    <DualText english="Buy & Sell" id="nav_marketplace" />
                </button>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(255,255,255,0.05)', padding: '0.5rem 0.75rem', borderRadius: '8px' }}>
                <Languages size={18} color="#10b981" />
                <select
                    value={lang}
                    onChange={(e) => setLang(e.target.value)}
                    style={{
                        background: 'transparent',
                        border: 'none',
                        color: 'white',
                        outline: 'none',
                        fontSize: '0.9rem',
                        cursor: 'pointer'
                    }}
                >
                    {languages.map(l => (
                        <option key={l.code} value={l.code} style={{ background: '#1e293b' }}>
                            {l.name}
                        </option>
                    ))}
                </select>
            </div>
        </nav>
    );
};
