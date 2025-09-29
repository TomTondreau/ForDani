import React from 'react';
import FocusTimer from './FocusTimer';
import BreathingExercise from './BreathingExercise';

const Tools = () => {
  return (
    <div className="flex flex-col items-center gap-8">
      <FocusTimer />
      <BreathingExercise />
    </div>
  );
};

export default Tools;
