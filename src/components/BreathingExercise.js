import React, { useState, useEffect } from 'react';
import './BreathingExercise.css';

const BreathingExercise = () => {
  const [instruction, setInstruction] = useState('Inhala');
  const [animation, setAnimation] = useState(false);

  useEffect(() => {
    setAnimation(true);
    const cycle = () => {
      setInstruction('Inhala');
      setTimeout(() => setInstruction('Sostén'), 4000);
      setTimeout(() => setInstruction('Exhala'), 8000);
    };
    cycle();
    const interval = setInterval(cycle, 14000);
    return () => {
      clearInterval(interval);
      setAnimation(false);
    };
  }, []);

  return (
    <div className="flex flex-col items-center p-4 rounded-lg bg-white bg-opacity-10 mt-8">
      <h3 className="text-xl font-bold mb-4">Ejercicio de Respiración</h3>
      <div className={`heart ${animation ? 'breathing-animation' : ''}`}></div>
      <h2 className="text-3xl font-bold mt-4">{instruction}</h2>
    </div>
  );
};

export default BreathingExercise;
