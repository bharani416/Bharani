import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, 
  Settings, 
  Plus, 
  Timer, 
  Trophy, 
  LayoutDashboard, 
  ChevronRight,
  TrendingDown,
  UserPlus
} from 'lucide-react';
import { Sport, Athlete, PerformanceLog } from './types';
import { AthleteCard } from './components/AthleteCard';
import { Logger } from './components/Logger';
import { TalentCurve } from './components/TalentCurve';
import { Leaderboard } from './components/Leaderboard';
import { ScoutInsight } from './components/ScoutInsight';
import { cn } from './lib/utils';

const DEFAULT_ATHLETES: Athlete[] = [
  {
    id: '1',
    name: "Rahul Sharma",
    age: 14,
    primarySport: Sport.ATHLETICS,
    performanceHistory: [
      { id: '101', date: '2026-05-01T10:00:00Z', testType: '100m Sprint', value: 13.45, metric: 'seconds' },
      { id: '102', date: '2026-05-05T10:00:00Z', testType: '100m Sprint', value: 12.90, metric: 'seconds' },
      { id: '103', date: '2026-05-10T10:00:00Z', testType: '100m Sprint', value: 12.45, metric: 'seconds' },
    ],
    badges: ["District Potential"],
  },
  {
    id: '2',
    name: "Priya Devi",
    age: 13,
    primarySport: Sport.KABADDI,
    performanceHistory: [
      { id: '201', date: '2026-05-02T10:00:00Z', testType: 'Long Jump', value: 3.45, metric: 'meters' },
      { id: '202', date: '2026-05-08T10:00:00Z', testType: 'Long Jump', value: 3.80, metric: 'meters' },
    ],
    badges: [],
  }
];

export default function App() {
  const [athletes, setAthletes] = useState<Athlete[]>(() => {
    const saved = localStorage.getItem('kp_athletes');
    return saved ? JSON.parse(saved) : DEFAULT_ATHLETES;
  });
  
  const [selectedAthleteId, setSelectedAthleteId] = useState<string | null>(athletes[0]?.id || null);
  const [activeTab, setActiveTab] = useState<"dashboard" | "athletes" | "logger">("dashboard");
  const [showAddForm, setShowAddForm] = useState(false);

  // New Athlete Form
  const [newName, setNewName] = useState("");
  const [newAge, setNewAge] = useState(12);
  const [newSport, setNewSport] = useState<Sport>(Sport.ATHLETICS);

  useEffect(() => {
    localStorage.setItem('kp_athletes', JSON.stringify(athletes));
  }, [athletes]);

  const selectedAthlete = athletes.find(a => a.id === selectedAthleteId);

  const addAthlete = (e: React.FormEvent) => {
    e.preventDefault();
    const newAthlete: Athlete = {
      id: Date.now().toString(),
      name: newName,
      age: newAge,
      primarySport: newSport,
      performanceHistory: [],
      badges: [],
    };
    setAthletes([...athletes, newAthlete]);
    setNewName("");
    setShowAddForm(false);
    setSelectedAthleteId(newAthlete.id);
  };

  const addLog = (athleteId: string, value: number, metric: "seconds" | "meters", testType: string) => {
    const newLog: PerformanceLog = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      testType,
      value,
      metric,
    };

    setAthletes(prev => prev.map(a => {
      if (a.id === athleteId) {
        const history = [...a.performanceHistory, newLog];
        // Automatic Badge Logic
        const badges = [...a.badges];
        if (testType === '100m Sprint' && value < 12.5 && !badges.includes("District Ready")) {
          badges.push("District Ready");
        }
        return { ...a, performanceHistory: history, badges };
      }
      return a;
    }));
  };

  return (
    <div className="min-h-screen bg-white text-zinc-900 font-sans flex flex-col md:flex-row overflow-hidden">
      
      {/* Sidebar Navigation */}
      <nav className="w-full md:w-24 bg-zinc-900 md:h-screen flex md:flex-col items-center justify-between p-4 md:py-8 z-50">
        <div className="flex md:flex-col gap-6 md:gap-8 items-center">
          <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center font-black text-zinc-900 text-xl tracking-tighter">
            KP
          </div>
          <button 
            onClick={() => setActiveTab("dashboard")}
            className={cn("p-3 rounded-2xl transition-all", activeTab === "dashboard" ? "bg-white text-zinc-900 shadow-lg" : "text-zinc-500 hover:text-white")}
          >
            <LayoutDashboard className="w-6 h-6" />
          </button>
          <button 
            onClick={() => setActiveTab("athletes")}
            className={cn("p-3 rounded-2xl transition-all", activeTab === "athletes" ? "bg-white text-zinc-900 shadow-lg" : "text-zinc-500 hover:text-white")}
          >
            <Users className="w-6 h-6" />
          </button>
          <button 
            onClick={() => setActiveTab("logger")}
            className={cn("p-3 rounded-2xl transition-all", activeTab === "logger" ? "bg-white text-zinc-900 shadow-lg" : "text-zinc-500 hover:text-white")}
          >
            <Timer className="w-6 h-6" />
          </button>
        </div>
        <div className="hidden md:block">
          <button className="text-zinc-500 hover:text-white p-3">
            <Settings className="w-6 h-6" />
          </button>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 h-screen overflow-y-auto bg-zinc-50/50">
        <header className="p-6 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-1">Rural Talent Program</p>
            <h1 className="text-3xl font-black tracking-tight">Kreeda-Prerana Scout</h1>
          </div>
          
          <div className="flex items-center gap-2">
            <div className="hidden sm:flex flex-col items-end mr-4">
              <span className="text-xs font-bold">Vivekananda Vidyalaya</span>
              <span className="text-[10px] text-zinc-400 uppercase">Primary School District Log</span>
            </div>
            <button 
              onClick={() => { setActiveTab("athletes"); setShowAddForm(true); }}
              className="bg-zinc-900 text-white px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-zinc-800 transition-all"
            >
              <UserPlus className="w-4 h-4" /> Add Athlete
            </button>
          </div>
        </header>

        <section className="px-6 md:px-10 pb-20">
          <AnimatePresence mode="wait">
            {activeTab === "dashboard" && (
              <motion.div 
                key="dashboard"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8"
              >
                <div className="lg:col-span-8 space-y-8">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="p-4 bg-white rounded-2xl border border-zinc-200 shadow-sm">
                      <p className="text-[10px] font-bold text-zinc-400 uppercase mb-2">Total Athletes</p>
                      <p className="text-3xl font-black">{athletes.length}</p>
                    </div>
                    <div className="p-4 bg-zinc-900 text-white rounded-2xl shadow-sm">
                      <p className="text-[10px] font-bold text-zinc-500 uppercase mb-2">Milestones Hit</p>
                      <p className="text-3xl font-black">{athletes.reduce((acc, a) => acc + a.badges.length, 0)}</p>
                    </div>
                    <div className="p-4 bg-white rounded-2xl border border-zinc-200 shadow-sm">
                      <p className="text-[10px] font-bold text-zinc-400 uppercase mb-2">Tests Logged</p>
                      <p className="text-3xl font-black">{athletes.reduce((acc, a) => acc + a.performanceHistory.length, 0)}</p>
                    </div>
                  </div>
                  
                  <div className="bg-white rounded-3xl border border-zinc-200 p-8">
                    <h2 className="text-xl font-black mb-6">Recent Millestones</h2>
                    <div className="space-y-4">
                      {athletes.filter(a => a.badges.length > 0).slice(0, 3).map(a => (
                        <div key={a.id} className="flex items-center gap-4 p-3 bg-zinc-50 rounded-2xl">
                          <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                            <Trophy className="w-5 h-5 text-yellow-600" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-bold text-sm">{a.name}</h4>
                            <p className="text-xs text-zinc-500">Awarded: {a.badges[0]}</p>
                          </div>
                          <ChevronRight className="w-4 h-4 text-zinc-300" />
                        </div>
                      ))}
                    </div>
                  </div>

                  <Leaderboard athletes={athletes} testType="100m Sprint" />
                </div>
                
                <div className="lg:col-span-4 space-y-8">
                  <div className="bg-zinc-900 text-white p-6 rounded-3xl relative overflow-hidden h-full min-h-[300px] flex flex-col justify-between">
                    <div className="relative z-10">
                      <h2 className="text-2xl font-black leading-tight mb-2">Spot the<br />Diamonds.</h2>
                      <p className="text-sm text-zinc-500">Every rural child deserves a digital path to glory. Identifying talent early feeds into national academies.</p>
                    </div>
                    <div className="relative z-10 pt-4 flex gap-2">
                       <span className="px-3 py-1 bg-zinc-800 rounded-full text-[10px] font-bold uppercase tracking-widest text-zinc-400">Khelo India Support</span>
                    </div>
                    <div className="absolute top-0 right-0 w-48 h-48 bg-zinc-800 rounded-full -mr-20 -mt-20 opacity-50 blur-3xl"></div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "athletes" && (
              <motion.div 
                key="athletes"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8"
              >
                <div className="lg:col-span-4 flex flex-col gap-4">
                  <div className="flex items-center justify-between mb-2">
                    <h2 className="font-black text-xl">Athletes</h2>
                    <button onClick={() => setShowAddForm(true)} className="p-2 bg-zinc-200 rounded-lg hover:bg-zinc-300 transition-colors">
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  {showAddForm && (
                     <motion.form 
                      onSubmit={addAthlete}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="bg-white border-2 border-zinc-900 rounded-2xl p-4 space-y-4 mb-4"
                     >
                        <h3 className="font-bold text-sm">New Athlete Profile</h3>
                        <input 
                          autoFocus
                          required
                          placeholder="Full Name"
                          className="w-full bg-zinc-50 border-zinc-200 rounded-lg p-2 text-sm"
                          value={newName}
                          onChange={e => setNewName(e.target.value)}
                        />
                        <div className="grid grid-cols-2 gap-2">
                          <input 
                            type="number"
                            placeholder="Age"
                            className="bg-zinc-50 border-zinc-200 rounded-lg p-2 text-sm"
                            value={newAge}
                            onChange={e => setNewAge(parseInt(e.target.value))}
                          />
                          <select 
                            className="bg-zinc-50 border-zinc-200 rounded-lg p-2 text-sm"
                            value={newSport}
                            onChange={e => setNewSport(e.target.value as Sport)}
                          >
                            {Object.values(Sport).map(s => <option key={s} value={s}>{s}</option>)}
                          </select>
                        </div>
                        <div className="flex gap-2">
                          <button type="button" onClick={() => setShowAddForm(false)} className="flex-1 py-2 text-sm font-bold text-zinc-500">Cancel</button>
                          <button type="submit" className="flex-1 py-2 bg-zinc-900 text-white rounded-lg text-sm font-bold">Save Profile</button>
                        </div>
                     </motion.form>
                  )}

                  <div className="space-y-4 overflow-y-auto max-h-[600px] pr-2">
                    {athletes.map(a => (
                      <AthleteCard 
                        key={a.id} 
                        athlete={a} 
                        onClick={() => setSelectedAthleteId(a.id)}
                        selected={selectedAthleteId === a.id}
                      />
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-8">
                  {selectedAthlete ? (
                    <div className="space-y-8">
                      <div className="bg-white rounded-3xl border border-zinc-200 p-8 shadow-sm">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                          <div className="flex items-center gap-6">
                            <div className="w-20 h-20 bg-zinc-900 text-white rounded-full flex items-center justify-center font-black text-2xl">
                              {selectedAthlete.name.charAt(0)}
                            </div>
                            <div>
                               <h2 className="text-3xl font-black">{selectedAthlete.name}</h2>
                               <p className="text-zinc-500 font-medium">Age {selectedAthlete.age} • {selectedAthlete.primarySport} Specialization</p>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            {selectedAthlete.badges.map((b, i) => (
                              <div key={i} className="flex items-center gap-2 px-4 py-2 bg-yellow-50 text-yellow-700 rounded-xl border border-yellow-200 text-sm font-bold">
                                <Trophy className="w-4 h-4" /> {b}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-8">
                           <TalentCurve 
                            logs={selectedAthlete.performanceHistory} 
                            title={selectedAthlete.performanceHistory[0]?.testType || "Performance"} 
                           />
                           <ScoutInsight athlete={selectedAthlete} />
                        </div>
                        <div className="bg-white rounded-3xl border border-zinc-200 p-8">
                           <div className="flex items-center justify-between mb-6">
                              <h3 className="font-bold">Execution Logs</h3>
                              <TrendingDown className="w-4 h-4 text-zinc-300" />
                           </div>
                           <div className="space-y-4">
                              {selectedAthlete.performanceHistory.length === 0 ? (
                                <p className="text-center py-10 text-zinc-400 italic text-sm">No trials recorded yet</p>
                              ) : (
                                selectedAthlete.performanceHistory.slice().reverse().map(log => (
                                  <div key={log.id} className="flex items-center justify-between p-4 bg-zinc-50 rounded-2xl border border-zinc-100">
                                    <div>
                                      <p className="text-[10px] font-bold text-zinc-400 uppercase">{log.testType}</p>
                                      <p className="text-xs text-zinc-500 font-medium">{new Date(log.date).toLocaleDateString()}</p>
                                    </div>
                                    <div className="text-right">
                                      <p className="text-lg font-black font-mono">{log.value.toFixed(2)}</p>
                                      <p className="text-[10px] font-medium text-zinc-400 uppercase">{log.metric}</p>
                                    </div>
                                  </div>
                                ))
                              )}
                           </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="h-[400px] flex items-center justify-center rounded-3xl border-2 border-dashed border-zinc-200 bg-zinc-50/50 text-zinc-400">
                      Select an athlete to see the Scouting Dashboard
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {activeTab === "logger" && (
              <motion.div 
                key="logger"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="max-w-xl mx-auto"
              >
                  <div className="mb-8 text-center px-4">
                    <h2 className="text-3xl font-black mb-2">Trial Logger</h2>
                    <p className="text-zinc-500">Capture precision millestones in real-time. Results are instantly synced to the Digital Scout.</p>
                  </div>

                  <div className="mb-6 p-4 bg-white rounded-2xl border border-zinc-200 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                       <div className="w-10 h-10 bg-zinc-900 text-white rounded-full flex items-center justify-center font-bold">
                          {selectedAthlete?.name.charAt(0) || "?"}
                       </div>
                       <div>
                          <p className="text-[10px] font-bold text-zinc-400 uppercase">Target Athlete</p>
                          <p className="font-bold text-sm tracking-tight">{selectedAthlete?.name || "No athlete selected"}</p>
                       </div>
                    </div>
                    <button 
                      onClick={() => setActiveTab("athletes")}
                      className="text-xs font-bold text-zinc-400 hover:text-zinc-900 underline underline-offset-4"
                    >
                      Change
                    </button>
                  </div>

                  {selectedAthlete ? (
                    <Logger onSave={(v, m, t) => addLog(selectedAthlete.id, v, m, t)} />
                  ) : (
                    <div className="bg-red-50 border border-red-100 p-6 rounded-2xl text-center">
                       <p className="text-red-900 font-bold mb-4">You must select an athlete to record a session</p>
                       <button onClick={() => setActiveTab("athletes")} className="bg-red-900 text-white px-6 py-2 rounded-xl text-sm font-bold">Select Athlete</button>
                    </div>
                  )}

                  <div className="mt-12">
                     <h3 className="font-bold text-sm text-zinc-400 uppercase tracking-widest mb-4">Batch Mode Insights</h3>
                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 opacity-50 pointer-events-none">
                        <div className="p-4 border border-zinc-200 rounded-2xl bg-zinc-100 flex items-center gap-3">
                           <div className="p-2 bg-zinc-200 rounded-lg"><Users className="w-4 h-4" /></div>
                           <span className="text-xs font-bold font-mono">CLASS_A_30.csv</span>
                        </div>
                        <div className="p-4 border border-zinc-200 rounded-2xl bg-zinc-100 flex items-center gap-3">
                           <div className="p-2 bg-zinc-200 rounded-lg"><Users className="w-4 h-4" /></div>
                           <span className="text-xs font-bold font-mono">DISTRICT_QUAL.pdf</span>
                        </div>
                     </div>
                     <p className="mt-4 text-[10px] text-zinc-400 italic">* Batch Entry and CSV upload is available in the Pro Scouting Suite.</p>
                  </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      </main>

      {/* Floating App Badge (Mobile only) */}
      <div className="md:hidden fixed bottom-6 right-6 bg-zinc-900 text-white p-4 rounded-2xl shadow-2xl z-[100]">
        <Trophy className="w-6 h-6" />
      </div>
    </div>
  );
}
