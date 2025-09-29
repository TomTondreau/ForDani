import React, { useState } from 'react';
import Header from './components/Header';
import Quotes from './components/Quotes';
import MenstrualCalendar from './components/MenstrualCalendar';
import Tools from './components/Tools';
import Partner from './components/Partner';

function App() {
  const [view, setView] = useState('calendar');

  const renderView = () => {
    switch (view) {
      case 'calendar':
        return <MenstrualCalendar />;
      case 'tools':
        return <Tools />;
      case 'partner':
        return <Partner />;
      default:
        return <MenstrualCalendar />;
    }
  };

  return (
    <div className="font-sans">
      <Header />
      <Quotes />
      <nav className="flex justify-center gap-4 p-4">
        <button
          className={`py-2 px-4 rounded-full transition-colors duration-300 ${view === 'calendar' ? 'bg-accent text-white' : 'bg-secondary text-white'}`}
          onClick={() => setView('calendar')}
        >
          Calendario
        </button>
        <button
          className={`py-2 px-4 rounded-full transition-colors duration-300 ${view === 'tools' ? 'bg-accent text-white' : 'bg-secondary text-white'}`}
          onClick={() => setView('tools')}
        >
          Herramientas
        </button>
        <button
          className={`py-2 px-4 rounded-full transition-colors duration-300 ${view === 'partner' ? 'bg-accent text-white' : 'bg-secondary text-white'}`}
          onClick={() => setView('partner')}
        >
          Para Tom
        </button>
      </nav>
      <main className="p-4 text-white">
        {renderView()}
      </main>
    </div>
  );
}

export default App;
