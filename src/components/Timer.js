import React, { useState, useEffect, useRef } from 'react';

const Timer = () => {
  const [mode, setMode] = useState('work'); // 'work' or 'break'
  const [timeLeft, setTimeLeft] = useState(25 * 60); // 25 minutes in seconds
  const [isRunning, setIsRunning] = useState(false);
  const [sessions, setSessions] = useState(0);
  const intervalRef = useRef(null);

  const workTime = 25 * 60; // 25 minutes
  const breakTime = 5 * 60; // 5 minutes

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            // Timer finished
            if (mode === 'work') {
              setSessions(prev => prev + 1);
              setMode('break');
              return breakTime;
            } else {
              setMode('work');
              return workTime;
            }
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }

    return () => clearInterval(intervalRef.current);
  }, [isRunning, mode, workTime, breakTime]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const startTimer = () => {
    setIsRunning(true);
  };

  const pauseTimer = () => {
    setIsRunning(false);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setTimeLeft(mode === 'work' ? workTime : breakTime);
  };

  const switchMode = () => {
    setIsRunning(false);
    if (mode === 'work') {
      setMode('break');
      setTimeLeft(breakTime);
    } else {
      setMode('work');
      setTimeLeft(workTime);
    }
  };

  const progress = ((mode === 'work' ? workTime : breakTime) - timeLeft) / (mode === 'work' ? workTime : breakTime) * 100;

  return (
    <div className="bg-white rounded-lg shadow-md p-8 max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">⏱️ Smart Timer</h3>
        <span className="text-sm text-gray-500">Sessions: {sessions}</span>
      </div>
      
      <div className="text-center mb-8">
        <div className="text-6xl font-mono font-bold text-blue-600 mb-4">
          {formatTime(timeLeft)}
        </div>
        <div className={`text-lg font-medium ${mode === 'work' ? 'text-blue-600' : 'text-green-600'}`}>
          {mode === 'work' ? 'Focus Time' : 'Break Time'}
        </div>
      </div>

      <div className="mb-4">
        <div className="flex justify-between text-sm text-gray-600 mb-1">
          <span>Progress</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className={`h-2 rounded-full transition-all duration-1000 ${mode === 'work' ? 'bg-blue-600' : 'bg-green-600'}`}
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      <div className="flex space-x-3">
        <button
          onClick={isRunning ? pauseTimer : startTimer}
          className={`flex-1 py-3 px-6 rounded-lg font-medium transition-colors text-lg ${
            isRunning 
              ? 'bg-gray-500 hover:bg-gray-600 text-white' 
              : 'bg-blue-600 hover:bg-blue-700 text-white'
          }`}
        >
          {isRunning ? '⏸️ Pause' : '▶️ Start'}
        </button>
        <button
          onClick={resetTimer}
          className="px-6 py-3 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg font-medium transition-colors text-lg"
        >
          🔄 Reset
        </button>
        <button
          onClick={switchMode}
          className="px-6 py-3 bg-purple-100 hover:bg-purple-200 text-purple-700 rounded-lg font-medium transition-colors text-lg"
        >
          🔄 Switch
        </button>
      </div>

      <div className="mt-4 text-xs text-gray-500 text-center">
        Pomodoro technique: 25min focus, 5min break
      </div>
    </div>
  );
};

export default Timer;
