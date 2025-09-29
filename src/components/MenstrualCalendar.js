import React, { useState, useEffect } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import './MenstrualCalendar.css';

const MenstrualCalendar = () => {
  const [date, setDate] = useState(new Date());
  const [period, setPeriod] = useState([]);

  useEffect(() => {
    const storedPeriod = localStorage.getItem('period');
    if (storedPeriod) {
      setPeriod(JSON.parse(storedPeriod).map(d => new Date(d)));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('period', JSON.stringify(period));
  }, [period]);

  const handleDateChange = (newDate) => {
    setDate(newDate);
  };

  const markPeriod = () => {
    setPeriod([...period, date]);
  };

  const resetCalendar = () => {
    setPeriod([]);
    localStorage.removeItem('period');
  };

  const exportToGoogleCalendar = () => {
    if (period.length > 0) {
      const lastPeriodDate = period[period.length - 1];
      const startTime = lastPeriodDate.toISOString().replace(/-|:|\.\d\d\d/g,"");
      const endTime = new Date(lastPeriodDate.getTime() + 60 * 60 * 1000).toISOString().replace(/-|:|\.\d\d\d/g,"");

      const googleCalendarUrl = `https://www.google.com/calendar/render?action=TEMPLATE&text=Inicio+del+periodo&dates=${startTime}/${endTime}&details=Recordatorio+del+ciclo+menstrual&sf=true&output=xml`;

      window.open(googleCalendarUrl, '_blank');
    } else {
      alert('No hay fechas de periodo para exportar.');
    }
  };

  return (
    <div className="flex flex-col items-center">
      <h2 className="text-2xl font-bold mb-4">Calendario Menstrual</h2>
      <Calendar
        onChange={handleDateChange}
        value={date}
        tileClassName={({ date, view }) => {
          if (view === 'month' && period.find(d => d.toDateString() === date.toDateString())) {
            return 'period-day';
          }
        }}
      />
      <div className="mt-4 flex gap-4">
        <button onClick={markPeriod} className="bg-accent hover:bg-opacity-80 text-white font-bold py-2 px-4 rounded-full transition-colors duration-300">
          Marcar inicio del periodo
        </button>
        <button onClick={resetCalendar} className="bg-secondary hover:bg-opacity-80 text-white font-bold py-2 px-4 rounded-full transition-colors duration-300">
          Resetear Calendario
        </button>
        <button onClick={exportToGoogleCalendar} className="bg-secondary hover:bg-opacity-80 text-white font-bold py-2 px-4 rounded-full transition-colors duration-300">
          Exportar a Google Calendar
        </button>
      </div>
    </div>
  );
};

export default MenstrualCalendar;
