import React, { useState } from 'react';
import { Athlete } from '../types';
import { Sparkles, Loader2, Search } from 'lucide-react';
import { cn } from '../lib/utils';

interface ScoutInsightProps {
  athlete: Athlete;
}

export const ScoutInsight: React.FC<ScoutInsightProps> = ({ athlete }) => {
  const [insight, setInsight] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const getInsight = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ athleteData: athlete }),
      });
      const data = await response.json();
      setInsight(data.analysis);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-zinc-50 rounded-2xl border-2 border-zinc-200 border-dashed p-6">
      {!insight && !loading ? (
        <div className="text-center py-4">
          <div className="w-12 h-12 bg-white rounded-full border border-zinc-200 flex items-center justify-center mx-auto mb-4 shadow-sm">
            <Sparkles className="w-6 h-6 text-zinc-400" />
          </div>
          <h3 className="font-bold mb-2">Digital Scout Analysis</h3>
          <p className="text-sm text-zinc-500 mb-6">Use AI to identify hidden potential and development areas based on history.</p>
          <button 
            onClick={getInsight}
            className="bg-zinc-900 text-white px-6 py-3 rounded-xl font-bold flex items-center justify-center gap-2 mx-auto hover:bg-zinc-800 transition-all active:scale-95"
          >
            <Search className="w-4 h-4" /> Run Scout Probe
          </button>
        </div>
      ) : (
        <div>
          <div className="flex items-center justify-between mb-4">
             <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-zinc-900" />
                <h3 className="font-bold">Scout Insights</h3>
             </div>
             {loading && <Loader2 className="w-4 h-4 animate-spin" />}
          </div>
          
          <div className={cn(
            "text-sm text-zinc-700 leading-relaxed bg-white p-4 rounded-xl border border-zinc-200 whitespace-pre-wrap",
            loading && "opacity-50"
          )}>
            {loading ? "Generating report..." : insight}
          </div>
          
          {!loading && (
            <button 
              onClick={getInsight}
              className="mt-4 text-[10px] text-zinc-400 uppercase font-bold hover:text-zinc-900 transition-colors"
            >
              Refresh Analysis
            </button>
          )}
        </div>
      )}
    </div>
  );
};
