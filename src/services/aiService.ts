import AI_CONFIG from '../config/aiConfig';
import { format, getDay, differenceInDays, subDays, startOfWeek, endOfWeek, isWithinInterval, parseISO } from 'date-fns';
import { Habit, HabitRecord, UserProgress } from '../types/habit';

// AI Service для интеграции с OpenAI API
export interface AIInsight {
  id: string;
  type: 'pattern' | 'prediction' | 'recommendation' | 'warning';
  title: string;
  message: string;
  confidence: number;
  actionable: boolean;
  createdAt: Date;
}

export interface HabitAnalysis {
  habitId: string;
  patterns: string[];
  strengths: string[];
  weaknesses: string[];
  recommendations: string[];
  riskFactors: string[];
  nextActions: string[];
}

export interface UserProfile {
  userId: string;
  personality: string;
  motivationStyle: string;
  preferredTime: string;
  riskFactors: string[];
  strengths: string[];
}

// Story 1.4: Cached insights structure
export interface CachedInsights {
  insights: AIInsight[];
  lastCalculated: string; // ISO date
  dataVersion: number; // to invalidate on data changes
}

class AIService {
  private apiKey: string;
  private baseUrl: string;
  private model: string;

  constructor() {
    this.apiKey = AI_CONFIG.apiKey;
    this.baseUrl = AI_CONFIG.baseUrl;
    this.model = AI_CONFIG.model;
  }

  // Story 1.4: Enhanced pattern analysis with detailed insights
  async analyzeUserPatterns(
    habits: Habit[], 
    records: HabitRecord[], 
    userProgress: UserProgress | null
  ): Promise<AIInsight[]> {
    const startTime = performance.now();
    const insights: AIInsight[] = [];

    if (habits.length === 0) {
      return insights;
    }

    // Limit to last 90 days for performance
    const ninetyDaysAgo = subDays(new Date(), 90);
    const recentRecords = records.filter(r => {
      const recordDate = parseISO(r.date);
      return recordDate >= ninetyDaysAgo;
    });

    // Day-of-week pattern analysis
    const dayOfWeekPattern = this.analyzeDayOfWeekPattern(recentRecords);
    if (dayOfWeekPattern.bestDay) {
      insights.push({
        id: `pattern_dow_${Date.now()}`,
        type: 'pattern',
        title: 'Лучший день недели',
        message: `Вы наиболее активны в ${dayOfWeekPattern.bestDay}. Попробуйте планировать важные привычки на этот день.`,
        confidence: dayOfWeekPattern.confidence,
        actionable: true,
        createdAt: new Date()
      });
    }

    // Completion rate trends
    const trendAnalysis = this.analyzeCompletionTrends(recentRecords, habits);
    if (trendAnalysis.trend !== 'stable') {
      insights.push({
        id: `pattern_trend_${Date.now()}`,
        type: trendAnalysis.trend === 'improving' ? 'pattern' : 'warning',
        title: trendAnalysis.trend === 'improving' ? 'Улучшение прогресса' : 'Снижение активности',
        message: trendAnalysis.message,
        confidence: trendAnalysis.confidence,
        actionable: true,
        createdAt: new Date()
      });
    }

    // Streak pattern analysis
    if (userProgress?.streaks) {
      const streakPattern = this.analyzeStreakPatterns(userProgress.streaks, habits);
      if (streakPattern.insights.length > 0) {
        streakPattern.insights.forEach((insight, index) => {
          insights.push({
            id: `pattern_streak_${Date.now()}_${index}`,
            type: 'pattern',
            title: insight.title,
            message: insight.message,
            confidence: insight.confidence,
            actionable: true,
            createdAt: new Date()
          });
        });
      }
    }

    // Habit correlations
    const correlations = this.analyzeHabitCorrelations(habits, recentRecords);
    if (correlations.length > 0) {
      insights.push({
        id: `pattern_correlation_${Date.now()}`,
        type: 'pattern',
        title: 'Связи между привычками',
        message: correlations.join(' '),
        confidence: 0.75,
        actionable: true,
        createdAt: new Date()
      });
    }

    // Performance check
    const endTime = performance.now();
    const duration = endTime - startTime;
    if (duration > 500) {
      console.warn(`AI analysis took ${duration.toFixed(2)}ms (target: <500ms)`);
    }

    return insights;
  }

  // Story 1.4: Enhanced recommendation engine based on patterns
  async generateRecommendations(
    habits: Habit[], 
    records: HabitRecord[], 
    userProgress: UserProgress | null
  ): Promise<AIInsight[]> {
    const insights: AIInsight[] = [];

    if (habits.length === 0) {
      insights.push({
        id: `recommendation_first_${Date.now()}`,
        type: 'recommendation',
        title: 'Начните свой путь',
        message: 'Начните с создания своей первой привычки. Это отличный первый шаг!',
        confidence: 1.0,
        actionable: true,
        createdAt: new Date()
      });
      return insights;
    }

    // Limit to last 90 days
    const ninetyDaysAgo = subDays(new Date(), 90);
    const recentRecords = records.filter(r => {
      const recordDate = parseISO(r.date);
      return recordDate >= ninetyDaysAgo;
    });

    // Recommendations based on day-of-week patterns
    const dayPattern = this.analyzeDayOfWeekPattern(recentRecords);
    if (dayPattern.bestDay) {
      insights.push({
        id: `recommendation_schedule_${Date.now()}`,
        type: 'recommendation',
        title: 'Оптимальное планирование',
        message: `Вы наиболее активны в ${dayPattern.bestDay}. Попробуйте планировать важные привычки на этот день недели для лучших результатов.`,
        confidence: dayPattern.confidence,
        actionable: true,
        createdAt: new Date()
      });
    }

    // Recommendations based on habit count
    if (habits.length < 3) {
      insights.push({
        id: `recommendation_count_low_${Date.now()}`,
        type: 'recommendation',
        title: 'Расширьте список',
        message: 'Попробуйте добавить еще 1-2 привычки для лучшего баланса. Начните с простых действий, которые легко выполнять ежедневно.',
        confidence: 0.8,
        actionable: true,
        createdAt: new Date()
      });
    } else if (habits.length > 10) {
      insights.push({
        id: `recommendation_count_high_${Date.now()}`,
        type: 'recommendation',
        title: 'Фокус на важном',
        message: 'У вас много привычек. Рассмотрите возможность объединения похожих или фокусировки на 5-7 самых важных для лучшей консистентности.',
        confidence: 0.85,
        actionable: true,
        createdAt: new Date()
      });
    }

    // Recommendations based on completion rate
    const overallCompletionRate = this.calculateOverallCompletionRate(habits, recentRecords);
    if (overallCompletionRate < 0.5) {
      insights.push({
        id: `recommendation_completion_low_${Date.now()}`,
        type: 'recommendation',
        title: 'Улучшите консистентность',
        message: `Ваш общий процент выполнения ${Math.round(overallCompletionRate * 100)}%. Попробуйте выполнять привычки в одно и то же время каждый день для лучшей консистентности.`,
        confidence: 0.9,
        actionable: true,
        createdAt: new Date()
      });
    }

    // Recommendations based on streaks
    if (userProgress?.streaks) {
      const activeStreaks = Object.values(userProgress.streaks).filter(s => s.currentStreak > 0);
      if (activeStreaks.length === 0 && habits.length > 0) {
        insights.push({
          id: `recommendation_streak_${Date.now()}`,
          type: 'recommendation',
          title: 'Возобновите серии',
          message: 'Ваши серии прерваны. Попробуйте возобновить их сегодня - даже один день может стать началом новой серии!',
          confidence: 0.85,
          actionable: true,
          createdAt: new Date()
        });
      }
    }

    return insights.slice(0, 5); // Limit to 5 recommendations
  }

  // Предсказание возможных срывов (локальный анализ)
  async predictRisks(habits: any[], records: any[]): Promise<AIInsight[]> {
    const insights: AIInsight[] = [];

    if (habits.length === 0 || records.length === 0) {
      return insights;
    }

    // Анализ привычек с низким процентом выполнения
    const riskyHabits = this.findRiskyHabits(habits, records);
    if (riskyHabits.length > 0) {
      insights.push({
        id: `risk_habits_${Date.now()}`,
        type: 'warning',
        title: 'Привычки в зоне риска',
        message: `Следующие привычки требуют внимания: ${riskyHabits.map(h => h.title).join(', ')}. Они выполняются реже, чем обычно.`,
        confidence: 0.8,
        actionable: true,
        createdAt: new Date()
      });
    }

    // Анализ паттернов пропусков
    const riskPatterns = this.detectRiskPatterns(records);
    if (riskPatterns.length > 0) {
      insights.push({
        id: `risk_patterns_${Date.now()}`,
        type: 'pattern',
        title: 'Паттерны риска',
        message: riskPatterns.join(' '),
        confidence: 0.75,
        actionable: true,
        createdAt: new Date()
      });
    }

    // Стратегии предотвращения
    if (riskyHabits.length > 0) {
      insights.push({
        id: `strategies_${Date.now()}`,
        type: 'recommendation',
        title: 'Стратегии предотвращения',
        message: 'Упростите цели для проблемных привычек. Разбейте большие задачи на маленькие шаги. Установите напоминания на оптимальное время.',
        confidence: 0.85,
        actionable: true,
        createdAt: new Date()
      });
    }

    return insights;
  }

  // Вспомогательные методы для локального анализа
  // Story 1.4: Enhanced day-of-week pattern analysis
  private analyzeDayOfWeekPattern(records: HabitRecord[]): { bestDay: string | null; confidence: number } {
    const weekdayCounts = new Array(7).fill(0);
    const dayNames = ['воскресенье', 'понедельник', 'вторник', 'среду', 'четверг', 'пятницу', 'субботу'];
    
    records.forEach(record => {
      const date = parseISO(record.date);
      const dayOfWeek = getDay(date);
      weekdayCounts[dayOfWeek]++;
    });

    const maxCount = Math.max(...weekdayCounts);
    const totalCount = weekdayCounts.reduce((sum, count) => sum + count, 0);
    
    if (maxCount === 0 || totalCount < 7) {
      return { bestDay: null, confidence: 0 };
    }

    const bestDayIndex = weekdayCounts.indexOf(maxCount);
    const confidence = Math.min(0.95, 0.5 + (maxCount / totalCount) * 0.45);
    
    return { bestDay: dayNames[bestDayIndex], confidence };
  }

  // Story 1.4: Analyze completion rate trends
  private analyzeCompletionTrends(records: HabitRecord[], habits: Habit[]): { 
    trend: 'improving' | 'declining' | 'stable'; 
    message: string; 
    confidence: number 
  } {
    if (records.length < 14 || habits.length === 0) {
      return { trend: 'stable', message: 'Недостаточно данных для анализа тренда', confidence: 0 };
    }

    // Compare last 7 days vs previous 7 days
    const today = new Date();
    const sevenDaysAgo = subDays(today, 7);
    const fourteenDaysAgo = subDays(today, 14);

    const recentRecords = records.filter(r => {
      const recordDate = parseISO(r.date);
      return recordDate >= sevenDaysAgo;
    });

    const previousRecords = records.filter(r => {
      const recordDate = parseISO(r.date);
      return recordDate >= fourteenDaysAgo && recordDate < sevenDaysAgo;
    });

    const recentRate = recentRecords.length / (habits.length * 7);
    const previousRate = previousRecords.length / (habits.length * 7);

    const change = recentRate - previousRate;
    const changePercent = previousRate > 0 ? (change / previousRate) * 100 : 0;

    if (changePercent > 10) {
      return {
        trend: 'improving',
        message: `Ваш прогресс улучшается! За последние 7 дней активность выросла на ${Math.round(changePercent)}%`,
        confidence: Math.min(0.9, 0.6 + Math.abs(changePercent) / 100)
      };
    } else if (changePercent < -10) {
      return {
        trend: 'declining',
        message: `Замечено снижение активности на ${Math.round(Math.abs(changePercent))}% за последние 7 дней. Попробуйте возобновить регулярность.`,
        confidence: Math.min(0.9, 0.6 + Math.abs(changePercent) / 100)
      };
    }

    return {
      trend: 'stable',
      message: 'Ваш прогресс стабилен. Продолжайте в том же духе!',
      confidence: 0.7
    };
  }

  // Story 1.4: Analyze streak patterns
  private analyzeStreakPatterns(
    streaks: Record<string, { currentStreak: number; longestStreak: number }>,
    habits: Habit[]
  ): { insights: Array<{ title: string; message: string; confidence: number }> } {
    const insights: Array<{ title: string; message: string; confidence: number }> = [];
    
    const streakValues = Object.values(streaks);
    const activeStreaks = streakValues.filter(s => s.currentStreak > 0);
    const longestStreaks = streakValues.map(s => s.longestStreak);

    if (activeStreaks.length > 0) {
      const maxActiveStreak = Math.max(...activeStreaks.map(s => s.currentStreak));
      insights.push({
        title: 'Активные серии',
        message: `У вас ${activeStreaks.length} активных серий. Самая длинная - ${maxActiveStreak} дней. Отличная работа!`,
        confidence: 0.9
      });
    }

    if (longestStreaks.length > 0) {
      const maxLongestStreak = Math.max(...longestStreaks);
      if (maxLongestStreak >= 30) {
        insights.push({
          title: 'Долгосрочная последовательность',
          message: `Ваша самая длинная серия - ${maxLongestStreak} дней! Это показывает отличную дисциплину.`,
          confidence: 0.95
        });
      }
    }

    return { insights };
  }

  // Story 1.4: Analyze habit correlations
  private analyzeHabitCorrelations(habits: Habit[], records: HabitRecord[]): string[] {
    const correlations: string[] = [];

    if (habits.length < 2) return correlations;

    // Find habits that are often completed on the same day
    const habitPairs: Array<{ habit1: Habit; habit2: Habit; correlation: number }> = [];

    for (let i = 0; i < habits.length; i++) {
      for (let j = i + 1; j < habits.length; j++) {
        const habit1 = habits[i];
        const habit2 = habits[j];
        
        const habit1Dates = new Set(
          records.filter(r => r.habitId === habit1.id && r.completed).map(r => r.date)
        );
        const habit2Dates = new Set(
          records.filter(r => r.habitId === habit2.id && r.completed).map(r => r.date)
        );

        const commonDates = [...habit1Dates].filter(date => habit2Dates.has(date));
        const correlation = habit1Dates.size > 0 
          ? commonDates.length / Math.max(habit1Dates.size, habit2Dates.size)
          : 0;

        if (correlation > 0.5) {
          habitPairs.push({ habit1, habit2, correlation });
        }
      }
    }

    if (habitPairs.length > 0) {
      const topPair = habitPairs.sort((a, b) => b.correlation - a.correlation)[0];
      correlations.push(
        `Привычки "${topPair.habit1.title}" и "${topPair.habit2.title}" часто выполняются вместе (${Math.round(topPair.correlation * 100)}% совпадений). Попробуйте объединить их в один блок.`
      );
    }

    return correlations;
  }

  // Story 1.4: Calculate overall completion rate
  private calculateOverallCompletionRate(habits: Habit[], records: HabitRecord[]): number {
    if (habits.length === 0) return 0;

    const ninetyDaysAgo = subDays(new Date(), 90);
    const recentRecords = records.filter(r => {
      const recordDate = parseISO(r.date);
      return recordDate >= ninetyDaysAgo && r.completed;
    });

    const totalPossible = habits.length * 90;
    return totalPossible > 0 ? recentRecords.length / totalPossible : 0;
  }

  // Legacy method for backward compatibility
  private detectPatterns(habits: any[], records: any[]): string[] {
    const patterns: string[] = [];

    // Анализ дней недели
    const weekdayCounts = new Array(7).fill(0);
    records.forEach(record => {
      const date = new Date(record.date);
      weekdayCounts[date.getDay()]++;
    });

    const bestDayIndex = weekdayCounts.indexOf(Math.max(...weekdayCounts));
    const dayNames = ['воскресенье', 'понедельник', 'вторник', 'среду', 'четверг', 'пятницу', 'субботу'];
    
    if (weekdayCounts[bestDayIndex] > 0) {
      patterns.push(`Вы наиболее активны в ${dayNames[bestDayIndex]}.`);
    }

    // Анализ консистентности
    const totalDays = Math.min(30, records.length);
    const completionRate = (records.length / totalDays) * 100;
    
    if (completionRate > 80) {
      patterns.push('Вы показываете отличную последовательность в выполнении привычек!');
    } else if (completionRate > 60) {
      patterns.push('Ваша последовательность хорошая, но есть место для улучшения.');
    } else {
      patterns.push('Попробуйте увеличить регулярность выполнения привычек.');
    }

    return patterns;
  }

  private identifyStrengths(habits: any[], records: any[]): string[] {
    const strengths: string[] = [];

    if (habits.length > 0) {
      strengths.push(`У вас ${habits.length} активных привычек.`);

      // Сильные привычки
      const habitCompletion = habits.map(habit => {
        const habitRecords = records.filter(r => r.habitId === habit.id);
        return { habit, count: habitRecords.length };
      });

      const bestHabit = habitCompletion.reduce((best, current) => 
        current.count > best.count ? current : best
      );

      if (bestHabit.count > 10) {
        strengths.push(`Привычка "${bestHabit.habit.title}" выполняется очень последовательно (${bestHabit.count} раз).`);
      }
    }

    // Серии
    const streaks = this.calculateStreaks(records);
    if (streaks.maxStreak > 7) {
      strengths.push(`Ваша самая длинная серия - ${streaks.maxStreak} дней. Отличная работа!`);
    }

    return strengths;
  }

  private identifyWeaknesses(habits: any[], records: any[]): string[] {
    const weaknesses: string[] = [];

    if (habits.length === 0) {
      weaknesses.push('Начните с создания первой привычки.');
      return weaknesses;
    }

    // Привычки с низким выполнением
    const habitCompletion = habits.map(habit => {
      const habitRecords = records.filter(r => r.habitId === habit.id);
      return { habit, count: habitRecords.length, rate: (habitRecords.length / 30) * 100 };
    });

    const weakHabits = habitCompletion.filter(h => h.rate < 30);
    if (weakHabits.length > 0) {
      weaknesses.push(`Некоторые привычки выполняются реже: ${weakHabits.map(h => h.habit.title).join(', ')}.`);
    }

    // Отсутствие активности
    const recentRecords = records.filter(r => {
      const recordDate = new Date(r.date);
      const daysAgo = (Date.now() - recordDate.getTime()) / (1000 * 60 * 60 * 24);
      return daysAgo <= 7;
    });

    if (recentRecords.length === 0 && habits.length > 0) {
      weaknesses.push('В последние дни не было активности. Попробуйте возобновить выполнение привычек.');
    }

    return weaknesses;
  }

  private generateSimpleRecommendations(habits: any[], records: any[]): string[] {
    const recommendations: string[] = [];

    if (habits.length === 0) {
      recommendations.push('Создайте свою первую привычку и начните отслеживать прогресс.');
      return recommendations;
    }

    // Рекомендации на основе данных
    const totalRecords = records.length;
    const averagePerHabit = totalRecords / habits.length;

    if (averagePerHabit < 10) {
      recommendations.push('Попробуйте выполнять привычки чаще. Начните с небольших, но регулярных действий.');
    }

    // Рекомендации по сериям
    const streaks = this.calculateStreaks(records);
    if (streaks.currentStreak === 0 && totalRecords > 0) {
      recommendations.push('Ваша текущая серия прервана. Попробуйте возобновить её сегодня!');
    } else if (streaks.currentStreak > 0) {
      recommendations.push(`Продолжайте свою серию из ${streaks.currentStreak} дней!`);
    }

    // Общие рекомендации
    recommendations.push('Установите конкретное время для выполнения каждой привычки.');
    recommendations.push('Отслеживайте свой прогресс ежедневно и празднуйте маленькие победы.');

    return recommendations;
  }

  private findRiskyHabits(habits: any[], records: any[]): any[] {
    return habits.filter(habit => {
      const habitRecords = records.filter(r => r.habitId === habit.id);
      const completionRate = (habitRecords.length / 30) * 100;
      return completionRate < 40; // Привычки с выполнением меньше 40%
    });
  }

  private detectRiskPatterns(records: any[]): string[] {
    const patterns: string[] = [];

    // Анализ последних дней
    const recentRecords = records.filter(r => {
      const recordDate = new Date(r.date);
      const daysAgo = (Date.now() - recordDate.getTime()) / (1000 * 60 * 60 * 24);
      return daysAgo <= 7;
    });

    const olderRecords = records.filter(r => {
      const recordDate = new Date(r.date);
      const daysAgo = (Date.now() - recordDate.getTime()) / (1000 * 60 * 60 * 24);
      return daysAgo > 7 && daysAgo <= 14;
    });

    if (recentRecords.length < olderRecords.length) {
      patterns.push('В последнюю неделю активность снизилась по сравнению с предыдущей.');
    }

    // Анализ пропусков
    const gaps = this.findGaps(records);
    if (gaps.length > 3) {
      patterns.push('Обнаружены длинные перерывы в выполнении привычек.');
    }

    return patterns;
  }

  private findGaps(records: any[]): number[] {
    const gaps: number[] = [];
    const sortedRecords = [...records].sort((a, b) => 
      new Date(a.date).getTime() - new Date(b.date).getTime()
    );

    for (let i = 1; i < sortedRecords.length; i++) {
      const prevDate = new Date(sortedRecords[i - 1].date);
      const currDate = new Date(sortedRecords[i].date);
      const daysDiff = Math.ceil((currDate.getTime() - prevDate.getTime()) / (1000 * 60 * 60 * 24));
      
      if (daysDiff > 2) {
        gaps.push(daysDiff);
      }
    }

    return gaps;
  }

  private calculateStreaks(records: any[]): { currentStreak: number; maxStreak: number } {
    if (records.length === 0) return { currentStreak: 0, maxStreak: 0 };

    const sortedRecords = [...records].sort((a, b) => 
      new Date(b.date).getTime() - new Date(a.date).getTime()
    );

    let currentStreak = 0;
    let maxStreak = 0;
    let tempStreak = 1;

    // Текущая серия от сегодня
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let i = 0; i < sortedRecords.length; i++) {
      const recordDate = new Date(sortedRecords[i].date);
      recordDate.setHours(0, 0, 0, 0);
      
      const expectedDate = new Date(today);
      expectedDate.setDate(today.getDate() - currentStreak);
      
      if (recordDate.getTime() === expectedDate.getTime()) {
        currentStreak++;
      } else if (i === 0 && recordDate.getTime() < expectedDate.getTime() - 86400000) {
        // Если первая запись не сегодня и не вчера - серия прервана
        break;
      }
    }

    // Самая длинная серия
    for (let i = 1; i < sortedRecords.length; i++) {
      const prevDate = new Date(sortedRecords[i - 1].date);
      const currDate = new Date(sortedRecords[i].date);
      const daysDiff = Math.ceil((prevDate.getTime() - currDate.getTime()) / (1000 * 60 * 60 * 24));

      if (daysDiff === 1) {
        tempStreak++;
      } else {
        maxStreak = Math.max(maxStreak, tempStreak);
        tempStreak = 1;
      }
    }
    maxStreak = Math.max(maxStreak, tempStreak);

    return { currentStreak, maxStreak };
  }

  private buildAnalysisPrompt(habits: any[], records: any[]): string {
    return `
      Анализируй данные пользователя о привычках и дай структурированный анализ:

      Привычки:
      ${habits.map(h => `- ${h.title}: ${h.frequency}, цель: ${h.target} раз`).join('\n')}

      Записи за последние 30 дней:
      ${records.slice(-30).map(r => `- ${r.date}: ${r.completed ? 'выполнено' : 'пропущено'}`).join('\n')}

      Дай анализ в следующем формате:
      
      ПАТТЕРНЫ ПОВЕДЕНИЯ:
      [Опиши основные паттерны поведения пользователя]
      
      СИЛЬНЫЕ СТОРОНЫ:
      [Что у пользователя получается хорошо]
      
      СЛАБЫЕ СТОРОНЫ:
      [Что можно улучшить]
      
      РЕКОМЕНДАЦИИ:
      [Конкретные советы по улучшению]
      
      СЛЕДУЮЩИЕ ШАГИ:
      [Что делать дальше]
      
      Отвечай на русском языке, будь конкретным и полезным.
    `;
  }

  private buildRiskAnalysisPrompt(habits: any[], records: any[]): string {
    return `
      Проанализируй риски срыва привычек и дай предупреждения:

      ПРИВЫЧКИ:
      ${habits.map(h => `- ${h.title}: ${h.frequency}`).join('\n')}

      ИСТОРИЯ ВЫПОЛНЕНИЯ:
      ${records.map(r => `- ${r.date}: ${r.completed ? '✓' : '✗'}`).join('\n')}

      Проанализируй и дай предупреждения в формате:
      
      ПРИВЫЧКИ В ЗОНЕ РИСКА:
      [Какие привычки могут быть нарушены и почему]
      
      ПАТТЕРНЫ РИСКА:
      [Какие паттерны поведения ведут к срывам]
      
      ПРЕДУПРЕЖДЕНИЯ:
      [Конкретные предупреждения о возможных проблемах]
      
      СТРАТЕГИИ ПРЕДОТВРАЩЕНИЯ:
      [Как избежать срывов]
      
      Отвечай на русском языке, будь конкретным и полезным.
    `;
  }

  private parseAIResponse(content: string): AIInsight[] {
    const insights: AIInsight[] = [];
    
    // Парсим структурированный ответ
    const sections = {
      patterns: this.extractSection(content, 'ПАТТЕРНЫ ПОВЕДЕНИЯ'),
      strengths: this.extractSection(content, 'СИЛЬНЫЕ СТОРОНЫ'),
      weaknesses: this.extractSection(content, 'СЛАБЫЕ СТОРОНЫ'),
      recommendations: this.extractSection(content, 'РЕКОМЕНДАЦИИ'),
      nextSteps: this.extractSection(content, 'СЛЕДУЮЩИЕ ШАГИ')
    };

    // Создаем инсайты для каждого раздела
    if (sections.patterns) {
      insights.push({
        id: `insight_${Date.now()}_patterns`,
        type: 'pattern',
        title: 'Паттерны поведения',
        message: sections.patterns,
        confidence: 0.8,
        actionable: true,
        createdAt: new Date()
      });
    }

    if (sections.strengths) {
      insights.push({
        id: `insight_${Date.now()}_strengths`,
        type: 'recommendation',
        title: 'Сильные стороны',
        message: sections.strengths,
        confidence: 0.9,
        actionable: false,
        createdAt: new Date()
      });
    }

    if (sections.weaknesses) {
      insights.push({
        id: `insight_${Date.now()}_weaknesses`,
        type: 'warning',
        title: 'Области для улучшения',
        message: sections.weaknesses,
        confidence: 0.8,
        actionable: true,
        createdAt: new Date()
      });
    }

    if (sections.recommendations) {
      insights.push({
        id: `insight_${Date.now()}_recommendations`,
        type: 'recommendation',
        title: 'Рекомендации',
        message: sections.recommendations,
        confidence: 0.9,
        actionable: true,
        createdAt: new Date()
      });
    }

    if (sections.nextSteps) {
      insights.push({
        id: `insight_${Date.now()}_next_steps`,
        type: 'prediction',
        title: 'Следующие шаги',
        message: sections.nextSteps,
        confidence: 0.8,
        actionable: true,
        createdAt: new Date()
      });
    }

    // Если не удалось распарсить структурированный ответ, создаем общий инсайт
    if (insights.length === 0) {
      const cleanContent = content
        .replace(/[{}[\]]/g, '')
        .replace(/"/g, '')
        .replace(/,/g, '')
        .trim();
      
      insights.push({
        id: `insight_${Date.now()}`,
        type: 'recommendation',
        title: 'AI Анализ',
        message: cleanContent,
        confidence: 0.7,
        actionable: true,
        createdAt: new Date()
      });
    }

    return insights;
  }

  private extractSection(content: string, sectionName: string): string | null {
    const regex = new RegExp(`${sectionName}:\\s*([\\s\\S]*?)(?=\\n[A-ZА-Я]+:|$)`, 'i');
    const match = content.match(regex);
    return match ? match[1].trim() : null;
  }

  private parseRecommendations(content: string): string[] {
    // Простое парсинг рекомендаций из текста
    return content.split('\n')
      .filter(line => line.trim().length > 0)
      .map(line => line.replace(/^\d+\.\s*/, '').trim())
      .filter(line => line.length > 10);
  }

  private parseRiskInsights(content: string): AIInsight[] {
    const insights: AIInsight[] = [];
    
    // Парсим структурированный ответ для рисков
    const sections = {
      habitsAtRisk: this.extractSection(content, 'ПРИВЫЧКИ В ЗОНЕ РИСКА'),
      riskPatterns: this.extractSection(content, 'ПАТТЕРНЫ РИСКА'),
      warnings: this.extractSection(content, 'ПРЕДУПРЕЖДЕНИЯ'),
      strategies: this.extractSection(content, 'СТРАТЕГИИ ПРЕДОТВРАЩЕНИЯ')
    };

    // Создаем инсайты для каждого раздела
    if (sections.habitsAtRisk) {
      insights.push({
        id: `risk_${Date.now()}_habits`,
        type: 'warning',
        title: 'Привычки в зоне риска',
        message: sections.habitsAtRisk,
        confidence: 0.9,
        actionable: true,
        createdAt: new Date()
      });
    }

    if (sections.riskPatterns) {
      insights.push({
        id: `risk_${Date.now()}_patterns`,
        type: 'pattern',
        title: 'Паттерны риска',
        message: sections.riskPatterns,
        confidence: 0.8,
        actionable: true,
        createdAt: new Date()
      });
    }

    if (sections.warnings) {
      insights.push({
        id: `risk_${Date.now()}_warnings`,
        type: 'warning',
        title: 'Предупреждения',
        message: sections.warnings,
        confidence: 0.9,
        actionable: true,
        createdAt: new Date()
      });
    }

    if (sections.strategies) {
      insights.push({
        id: `risk_${Date.now()}_strategies`,
        type: 'recommendation',
        title: 'Стратегии предотвращения',
        message: sections.strategies,
        confidence: 0.8,
        actionable: true,
        createdAt: new Date()
      });
    }

    // Если не удалось распарсить структурированный ответ, создаем общий инсайт
    if (insights.length === 0) {
      const cleanContent = content
        .replace(/[{}[\]]/g, '')
        .replace(/"/g, '')
        .replace(/,/g, '')
        .trim();
      
      insights.push({
        id: `risk_${Date.now()}`,
        type: 'warning',
        title: 'Анализ рисков',
        message: cleanContent,
        confidence: 0.7,
        actionable: true,
        createdAt: new Date()
      });
    }

    return insights;
  }
}

export default AIService;
