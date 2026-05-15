export enum Sport {
  ATHLETICS = "Athletics",
  KABADDI = "Kabaddi",
  FOOTBALL = "Football",
  CRICKET = "Cricket",
  BASKETBALL = "Basketball",
}

export interface PerformanceLog {
  id: string;
  date: string;
  testType: string; // e.g., "100m Sprint", "Long Jump"
  value: number; // time in seconds or distance in meters
  metric: "seconds" | "meters";
}

export interface Athlete {
  id: string;
  name: string;
  age: number;
  primarySport: Sport;
  performanceHistory: PerformanceLog[];
  badges: string[];
}

export interface BatchPerformanceEntry {
  athleteId: string;
  value: number;
}
