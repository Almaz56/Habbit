export interface Habit {
  id: string;
  title: string;
  description?: string;
  color: string;
  icon: string;
  frequency: 'daily' | 'weekly' | 'monthly';
  target: number; // количество раз в день/неделю/месяц
  createdAt: Date;
  updatedAt: Date;
}

export interface HabitRecord {
  id: string;
  habitId: string;
  date: string; // YYYY-MM-DD format
  completed: boolean;
  value?: number; // для привычек с количественными целями
  notes?: string;
  createdAt: Date;
}

export interface HabitStats {
  habitId: string;
  totalDays: number;
  completedDays: number;
  currentStreak: number;
  longestStreak: number;
  completionRate: number; // процент выполнения
  lastCompleted?: Date;
}

export interface HabitCategory {
  id: string;
  name: string;
  color: string;
  icon: string;
}

// XP and Streak tracking types
export interface StreakData {
  currentStreak: number;
  longestStreak: number;
  lastCompletedDate: string; // ISO date string (YYYY-MM-DD)
}

export interface UserProgress {
  totalXP: number;
  streaks: Record<string, StreakData>; // key: habitId
}