import React from 'react';
import { Athlete } from '../types';
import { Trophy, Medal, Target } from 'lucide-react';
import { cn } from '../lib/utils';

interface LeaderboardProps {
  athletes: Athlete[];
  testType: string;
}

export const Leaderboard: React.FC<LeaderboardProps> = ({ athletes, testType }) => {
  const rankings = athletes
    .map(a => {
      const logs = a.performanceHistory.filter(l => l.testType === testType);
      const best = logs.length > 0 ? (testType.includes("Sprint") ? Math.min(...logs.map(l => l.value)) : Math.max(...logs.map(l => l.value))) : null;
      return { ...a, best };
    })
    .filter(a => a.best !== null)
    .sort((a, b) => {
      if (testType.includes("Sprint")) return (a.best || 0) - (b.best || 0);
      return (b.best || 0) - (a.best || 0);
    });

  return (
    <div className="bg-zinc-900 text-white rounded-2xl p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-zinc-800 rounded-lg">
          <Trophy className="w-5 h-5 text-yellow-400" />
        </div>
        <div>
          <h3 className="font-bold">Top Prospects</h3>
          <p className="text-[10px] text-zinc-500 uppercase tracking-widest">{testType}</p>
        </div>
      </div>

      <div className="space-y-3">
        {rankings.length === 0 ? (
          <p className="text-center py-4 text-zinc-500 text-sm italic">No records for this test yet</p>
        ) : (
          rankings.slice(0, 5).map((athlete, index) => (
            <div key={athlete.id} className="flex items-center gap-4 py-2 border-b border-zinc-800 last:border-0">
              <div className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs",
                index === 0 ? "bg-yellow-400 text-yellow-900" : 
                index === 1 ? "bg-zinc-300 text-zinc-700" :
                index === 2 ? "bg-amber-600 text-white" : "bg-zinc-800 text-zinc-500"
              )}>
                {index + 1}
              </div>
              <div className="flex-1">
                <div className="font-medium text-sm">{athlete.name}</div>
                <div className="text-[10px] text-zinc-500">{athlete.primarySport}</div>
              </div>
              <div className="font-mono text-sm font-bold">
                {athlete.best?.toFixed(2)}
                <span className="text-[10px] ml-1 opacity-40">
                  {testType.includes("Sprint") ? "s" : "m"}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
