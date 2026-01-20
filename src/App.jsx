import React, { useState, useEffect } from 'react';
import { Play, Square, RotateCcw } from 'lucide-react';

export default function CounterApp() {
  const [counter, setCounter] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');

  // Replace this with your actual backend URL after deployment
  const API_URL = 'https://counter-backend-2u7x.onrender.com/api';

  useEffect(() => {
    let interval;
    if (isRunning) {
      interval = setInterval(() => {
        fetchCounter();
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning]);

  const fetchCounter = async () => {
    try {
      const response = await fetch(`${API_URL}/counter`);
      const data = await response.json();
      setCounter(data.counter);
      setStatus(data.status);
      setError('');
    } catch (err) {
      setError('Failed to connect to backend');
      console.error(err);
    }
  };

  const handleStart = async () => {
    try {
      const response = await fetch(`${API_URL}/start`, {
        method: 'POST',
      });
      const data = await response.json();
      setIsRunning(true);
      setStatus('running');
      setError('');
    } catch (err) {
      setError('Failed to start counter');
      console.error(err);
    }
  };

  const handleStop = async () => {
    try {
      const response = await fetch(`${API_URL}/stop`, {
        method: 'POST',
      });
      const data = await response.json();
      setIsRunning(false);
      setStatus('stopped');
      setError('');
    } catch (err) {
      setError('Failed to stop counter');
      console.error(err);
    }
  };

  const handleReset = async () => {
    try {
      const response = await fetch(`${API_URL}/reset`, {
        method: 'POST',
      });
      const data = await response.json();
      setCounter(0);
      setIsRunning(false);
      setStatus('idle');
      setError('');
    } catch (err) {
      setError('Failed to reset counter');
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border border-white/20">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-white mb-2">Counter App</h1>
            <p className="text-purple-200">Simple Python Backend Demo</p>
          </div>

          <div className="bg-white/5 rounded-xl p-8 mb-6 border border-white/10">
            <div className="text-center">
              <div className="text-7xl font-bold text-white mb-2 font-mono">
                {counter}
              </div>
              <div className="text-sm text-purple-300 uppercase tracking-wider">
                seconds
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-2 mb-6">
            <div className={`w-2 h-2 rounded-full ${
              status === 'running' ? 'bg-green-400 animate-pulse' : 'bg-gray-400'
            }`} />
            <span className="text-white text-sm capitalize">{status}</span>
          </div>

          {error && (
            <div className="bg-red-500/20 border border-red-500/50 rounded-lg p-3 mb-6">
              <p className="text-red-200 text-sm text-center">{error}</p>
            </div>
          )}

          <div className="flex gap-3">
            <button
              onClick={handleStart}
              disabled={isRunning}
              className="flex-1 bg-green-500 hover:bg-green-600 disabled:bg-gray-500 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-lg transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
            >
              <Play size={20} />
              Start
            </button>

            <button
              onClick={handleStop}
              disabled={!isRunning}
              className="flex-1 bg-red-500 hover:bg-red-600 disabled:bg-gray-500 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-lg transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
            >
              <Square size={20} />
              Stop
            </button>

            <button
              onClick={handleReset}
              className="bg-purple-500 hover:bg-purple-600 text-white font-semibold py-3 px-6 rounded-lg transition-all flex items-center justify-center shadow-lg hover:shadow-xl"
            >
              <RotateCcw size={20} />
            </button>
          </div>

          <div className="mt-6 text-center">
            <p className="text-purple-200 text-xs">
              Backend Status: {error ? '🔴 Disconnected' : '🟢 Connected'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}