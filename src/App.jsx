import { createContext, useContext, useState } from 'react';
import { Navbar } from './components/Navbar';
import { LandingPage } from './components/LandingPage';
import { ChatInterface } from './components/ChatInterface';
import { Dashboard } from './components/Dashboard';
import { Forum } from './components/Forum';
import { Marketplace } from './components/Marketplace';
import { translations } from './utils/translations';

const LanguageContext = createContext();

export const useLanguage = () => useContext(LanguageContext);

export const DualText = ({ english, id, style = {} }) => {
  const { lang } = useLanguage();
  const translation = translations[lang]?.[id];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', ...style }}>
      <span>{english}</span>
      {translation && lang !== 'en' && (
        <span style={{
          fontSize: '0.75em',
          opacity: 0.85,
          fontWeight: 'normal',
          lineHeight: '1.2',
          marginTop: '2px',
          fontStyle: 'italic',
          letterSpacing: '0.02em'
        }}>
          {translation}
        </span>
      )}
    </div>
  );
};

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [lang, setLang] = useState('en');

  const renderPage = () => {
    switch (currentPage) {
      case 'home': return <LandingPage setCurrentPage={setCurrentPage} />;
      case 'chat': return <ChatInterface />;
      case 'dashboard': return <Dashboard />;
      case 'forum': return <Forum />;
      case 'marketplace': return <Marketplace />;
      default: return <LandingPage setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      <div className="App">
        <Navbar setCurrentPage={setCurrentPage} />
        <main>
          {renderPage()}
        </main>
      </div>
    </LanguageContext.Provider>
  );
}

export default App;
