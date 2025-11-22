import { Habit, HabitRecord, UserProgress } from '../types/habit';
import { subDays, format, startOfMonth, endOfMonth, eachDayOfInterval, getDay, parseISO, isSameDay } from 'date-fns';

// Story 1.6: Analytics data structures
export interface TrendDataPoint {
  date: string; // YYYY-MM-DD
  completionRate: number; // 0-100
  completed: number;
  total: number;
}

export interface HeatMapData {
  dayOfWeek: number; // 0-6 (Sunday-Saturday)
  dayName: string;
  activityLevel: number; // 0-100
  count: number;
}

export interface MonthlyCompletionData {
  date: string; // YYYY-MM-DD
  completed: number;
  total: number;
}

export interface StreakVisualizationData {
  habitId: string;
  habitName: string;
  currentStreak: number;
  longestStreak: number;
}

class AnalyticsService {
  // Story 1.6: Calculate trend data for last 30 days
  calculateTrendData(habits: Habit[], records: HabitRecord[]): TrendDataPoint[] {
    const startTime = performance.now();
    const today = new Date();
    const thirtyDaysAgo = subDays(today, 30);
    
    // Limit to last 30 days for performance
    const recentRecords = records.filter(r => {
      const recordDate = parseISO(r.date);
      return recordDate >= thirtyDaysAgo && r.completed;
    });

    const trendData: TrendDataPoint[] = [];
    const dayNames = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];

    for (let i = 29; i >= 0; i--) {
      const date = subDays(today, i);
      const dateStr = format(date, 'yyyy-MM-dd');
      
      const dayRecords = recentRecords.filter(r => {
        const recordDate = parseISO(r.date);
        return isSameDay(recordDate, date);
      });

      const completed = dayRecords.length;
      const total = habits.length;
      const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

      trendData.push({
        date: dateStr,
        completionRate,
        completed,
        total
      });
    }

    const endTime = performance.now();
    const duration = endTime - startTime;
    if (duration > 500) {
      console.warn(`Trend calculation took ${duration.toFixed(2)}ms (target: <500ms)`);
    }

    return trendData;
  }

  // Story 1.6: Calculate weekly heat map data
  calculateHeatMapData(records: HabitRecord[]): HeatMapData[] {
    const startTime = performance.now();
    const dayNames = ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота'];
    const dayShortNames = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
    
    // Group records by day of week
    const dayCounts = new Array(7).fill(0);
    const completedRecords = records.filter(r => r.completed);

    completedRecords.forEach(record => {
      const recordDate = parseISO(record.date);
      const dayOfWeek = getDay(recordDate);
      dayCounts[dayOfWeek]++;
    });

    // Calculate max count for normalization
    const maxCount = Math.max(...dayCounts, 1);

    const heatMapData: HeatMapData[] = dayCounts.map((count, dayOfWeek) => ({
      dayOfWeek,
      dayName: dayShortNames[dayOfWeek],
      activityLevel: maxCount > 0 ? Math.round((count / maxCount) * 100) : 0,
      count
    }));

    const endTime = performance.now();
    const duration = endTime - startTime;
    if (duration > 500) {
      console.warn(`Heat map calculation took ${duration.toFixed(2)}ms (target: <500ms)`);
    }

    return heatMapData;
  }

  // Story 1.6: Calculate monthly completion data
  calculateMonthlyData(habits: Habit[], records: HabitRecord[]): MonthlyCompletionData[] {
    const startTime = performance.now();
    const today = new Date();
    const monthStart = startOfMonth(today);
    const monthEnd = endOfMonth(today);
    const monthDays = eachDayOfInterval({ start: monthStart, end: monthEnd });

    const completedRecords = records.filter(r => r.completed);

    const monthlyData: MonthlyCompletionData[] = monthDays.map(day => {
      const dateStr = format(day, 'yyyy-MM-dd');
      const dayRecords = completedRecords.filter(r => {
        const recordDate = parseISO(r.date);
        return isSameDay(recordDate, day);
      });

      return {
        date: dateStr,
        completed: dayRecords.length,
        total: habits.length
      };
    });

    const endTime = performance.now();
    const duration = endTime - startTime;
    if (duration > 500) {
      console.warn(`Monthly calculation took ${duration.toFixed(2)}ms (target: <500ms)`);
    }

    return monthlyData;
  }

  // Story 1.6: Calculate streak visualization data
  calculateStreakData(habits: Habit[], userProgress: UserProgress | null): StreakVisualizationData[] {
    if (!userProgress?.streaks) {
      return [];
    }

    return habits.map(habit => {
      const streak = userProgress.streaks[habit.id] || {
        currentStreak: 0,
        longestStreak: 0,
        lastCompletedDate: ''
      };

      return {
        habitId: habit.id,
        habitName: habit.title,
        currentStreak: streak.currentStreak,
        longestStreak: streak.longestStreak
      };
    }).filter(data => data.currentStreak > 0 || data.longestStreak > 0)
      .sort((a, b) => b.currentStreak - a.currentStreak);
  }
}

export default new AnalyticsService();
