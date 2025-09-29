import React, { useState, useEffect } from 'react';

const FocusTimer = () => {
  const [minutes, setMinutes] = useState(25);
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);

  const alarm = new Audio('https://www.soundjay.com/buttons/beep-07.wav');

  useEffect(() => {
    let interval = null;
    if (isActive) {
      interval = setInterval(() => {
        if (seconds === 0) {
          if (minutes === 0) {
            clearInterval(interval);
            alarm.play();
            setIsActive(false);
          } else {
            setMinutes(minutes - 1);
            setSeconds(59);
          }
        } else {
          setSeconds(seconds - 1);
        }
      }, 1000);
    } else if (!isActive && seconds !== 0) {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isActive, seconds, minutes, alarm]);

  const toggle = () => {
    setIsActive(!isActive);
  };

  const reset = () => {
    setMinutes(25);
    setSeconds(0);
    setIsActive(false);
  };

  return (
    <div className="flex flex-col items-center p-4 rounded-lg bg-white bg-opacity-10">
      <h3 className="text-xl font-bold mb-4">Temporizador de Enfoque</h3>
      <div className="text-6xl font-bold">
        {minutes}:{seconds < 10 ? `0${seconds}` : seconds}
      </div>
      <div className="mt-4 flex gap-4">
        <button onClick={toggle} className="bg-accent hover:bg-opacity-80 text-white font-bold py-2 px-4 rounded-full transition-colors duration-300">
          {isActive ? 'Pausa' : 'Inicio'}
        </button>
        <button onClick={reset} className="bg-secondary hover:bg-opacity-80 text-white font-bold py-2 px-4 rounded-full transition-colors duration-300">
          Reset
        </button>
      </div>
    </div>
  );
};

export default FocusTimer;
