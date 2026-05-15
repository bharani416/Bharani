import React from 'react';
import { Athlete } from '../types';
import { User, Award, TrendingUp } from 'lucide-react';
import { cn } from '../lib/utils';

interface AthleteCardProps {
  athlete: Athlete;
  onClick: () => void;
  selected?: boolean;
}

export const AthleteCard: React.FC<AthleteCardProps> = ({ athlete, onClick, selected }) => {
  return (
    <div 
      onClick={onClick}
      className={cn(
        "p-4 rounded-xl border transition-all cursor-pointer group",
        selected 
          ? "bg-zinc-900 border-zinc-700 text-white shadow-lg scale-[1.02]" 
          : "bg-white border-zinc-200 hover:border-zinc-400 text-zinc-900"
      )}
    >
      <div className="flex items-center gap-3">
        <div className={cn(
          "w-12 h-12 rounded-full flex items-center justify-center",
          selected ? "bg-zinc-800" : "bg-zinc-100"
        )}>
          <User className="w-6 h-6" />
        </div>
        <div className="flex-1">
          <h3 className="font-bold leading-tight">{athlete.name}</h3>
          <p className={cn("text-xs", selected ? "text-zinc-400" : "text-zinc-500")}>
            Age: {athlete.age} • {athlete.primarySport}
          </p>
        </div>
        {athlete.badges.length > 0 && (
          <div className="flex -space-x-2">
            {athlete.badges.slice(0, 3).map((badge, i) => (
              <div key={i} className="w-6 h-6 bg-yellow-400 rounded-full border-2 border-white flex items-center justify-center shadow-sm">
                <Award className="w-3 h-3 text-yellow-900" />
              </div>
            ))}
          </div>
        )}
      </div>
      
      <div className="mt-4 flex items-center justify-between text-xs font-mono uppercase tracking-wider opacity-60">
        <span>History: {athlete.performanceHistory.length} logs</span>
        <TrendingUp className="w-3 h-3" />
      </div>
    </div>
  );
};
