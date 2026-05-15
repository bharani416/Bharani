import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Save, Timer, Ruler } from 'lucide-react';
import { cn } from '../lib/utils';

interface LoggerProps {
  onSave: (value: number, metric: "seconds" | "meters", testType: string) => void;
  defaultTest?: string;
}

export const Logger: React.FC<LoggerProps> = ({ onSave, defaultTest = "100m Sprint" }) => {
  const [mode, setMode] = useState<"timer" | "manual">("timer");
  const [testType, setTestType] = useState(defaultTest);
  
  // Timer State
  const [time, setTime] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const timerRef = useRef<number | null>(null);

  // Manual State
  const [manualValue, setManualValue] = useState("");

  useEffect(() => {
    if (isActive) {
      const startTime = Date.now() - time;
      timerRef.current = window.setInterval(() => {
        setTime(Date.now() - startTime);
      }, 10);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [isActive]);

  const toggleTimer = () => setIsActive(!isActive);
  const resetTimer = () => {
    setIsActive(false);
    setTime(0);
  };

  const handleSave = () => {
    const val = mode === "timer" ? time / 1000 : parseFloat(manualValue);
    if (isNaN(val)) return;
    onSave(val, mode === "timer" ? "seconds" : "meters", testType);
    if (mode === "timer") resetTimer();
    else setManualValue("");
  };

  const formatTime = (ms: number) => {
    const seconds = (ms / 1000).toFixed(2);
    return seconds;
  };

  return (
    <div className="bg-zinc-50 rounded-2xl border border-zinc-200 p-6">
      <div className="flex gap-2 mb-6">
        <button 
          onClick={() => setMode("timer")}
          className={cn(
            "flex-1 py-2 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-2",
            mode === "timer" ? "bg-white shadow-sm border border-zinc-200" : "text-zinc-500"
          )}
        >
          <Timer className="w-4 h-4" /> Stop Watch
        </button>
        <button 
          onClick={() => setMode("manual")}
          className={cn(
            "flex-1 py-2 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-2",
            mode === "manual" ? "bg-white shadow-sm border border-zinc-200" : "text-zinc-500"
          )}
        >
          <Ruler className="w-4 h-4" /> Manual Record
        </button>
      </div>

      <div className="space-y-4">
        <div>
          <label className="text-[10px] uppercase font-bold text-zinc-400 mb-1 block">Test Description</label>
          <input 
            type="text" 
            value={testType} 
            onChange={(e) => setTestType(e.target.value)}
            className="w-full bg-white border border-zinc-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900"
            placeholder="e.g. 100m Sprint"
          />
        </div>

        {mode === "timer" ? (
          <div className="text-center py-8">
            <div className="text-6xl font-mono font-bold tracking-tighter mb-8 tabular-nums">
              {formatTime(time)}
            </div>
            <div className="flex justify-center gap-4">
              <button 
                onClick={resetTimer}
                className="w-12 h-12 rounded-full border border-zinc-200 flex items-center justify-center hover:bg-zinc-100 transition-colors"
              >
                <RotateCcw className="w-5 h-5" />
              </button>
              <button 
                onClick={toggleTimer}
                className={cn(
                  "w-16 h-16 rounded-full flex items-center justify-center transition-all shadow-lg",
                  isActive ? "bg-zinc-900 text-white" : "bg-red-600 text-white"
                )}
              >
                {isActive ? <Pause className="w-8 h-8" /> : <Play className="w-8 h-8 ml-1" />}
              </button>
              <button 
                disabled={time === 0 || isActive}
                onClick={handleSave}
                className="w-12 h-12 rounded-full border border-zinc-200 flex items-center justify-center hover:bg-zinc-100 transition-colors disabled:opacity-30"
              >
                <Save className="w-5 h-5" />
              </button>
            </div>
          </div>
        ) : (
          <div className="py-8 space-y-4">
            <div>
              <label className="text-[10px] uppercase font-bold text-zinc-400 mb-1 block">Distance (Meters)</label>
              <input 
                type="number" 
                step="0.01"
                value={manualValue} 
                onChange={(e) => setManualValue(e.target.value)}
                className="w-full bg-white border border-zinc-200 rounded-lg px-3 py-4 text-3xl font-mono text-center focus:outline-none focus:ring-2 focus:ring-zinc-900"
                placeholder="0.00"
              />
            </div>
            <button 
              onClick={handleSave}
              className="w-full bg-zinc-900 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-zinc-800 transition-all"
            >
              <Save className="w-5 h-5" /> Save Record
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
