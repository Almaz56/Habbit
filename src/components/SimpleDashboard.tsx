import { motion } from 'framer-motion';
import { 
  Calendar, 
  TrendingUp, 
  CheckCircle
} from 'lucide-react';
import { useHabits } from '../context/HabitContext';
import { format, startOfWeek, endOfWeek, eachDayOfInterval, isSameDay } from 'date-fns';
import { ru } from 'date-fns/locale';
import { memo, useMemo, useState, useEffect } from 'react';
import analyticsService from '../services/analyticsService';
import TrendChart from './charts/TrendChart';
import HeatMap from './charts/HeatMap';
import CompletionGraph from './charts/CompletionGraph';
import StreakVisualization from './charts/StreakVisualization';

const SimpleDashboard = memo(function SimpleDashboard() {
  const { state } = useHabits();
  const [isLoadingAnalytics, setIsLoadingAnalytics] = useState(true);

  // Story 1.6: Calculate analytics data
  const analyticsData = useMemo(() => {
    setIsLoadingAnalytics(true);
    
    const trendData = analyticsService.calculateTrendData(state.habits, state.records);
    const heatMapData = analyticsService.calculateHeatMapData(state.records);
    const monthlyData = analyticsService.calculateMonthlyData(state.habits, state.records);
    const streakData = analyticsService.calculateStreakData(state.habits, state.userProgress);

    // Simulate async calculation for loading state
    setTimeout(() => setIsLoadingAnalytics(false), 100);

    return { trendData, heatMapData, monthlyData, streakData };
  }, [state.habits, state.records, state.userProgress]);

  // Мемоизируем вычисления
  const { today, weekStart, weekEnd, weekDays, completedToday, totalHabits, completionRate, completedThisWeek, weekData } = useMemo(() => {
    const today = new Date();
    const weekStart = startOfWeek(today, { weekStartsOn: 1 });
    const weekEnd = endOfWeek(today, { weekStartsOn: 1 });
    const weekDays = eachDayOfInterval({ start: weekStart, end: weekEnd });

    const completedToday = state.records.filter(record => 
      isSameDay(new Date(record.date), today)
    ).length;

    const totalHabits = state.habits.length;
    const completionRate = totalHabits > 0 ? Math.round((completedToday / totalHabits) * 100) : 0;

    const completedThisWeek = state.records.filter(record => {
      const recordDate = new Date(record.date);
      return recordDate >= weekStart && recordDate <= weekEnd;
    }).length;

    const weekData = weekDays.map((day) => {
      const dayRecords = state.records.filter(record => 
        isSameDay(new Date(record.date), day)
      );
      return { day, dayRecords, isToday: isSameDay(day, today) };
    });

    return { today, weekStart, weekEnd, weekDays, completedToday, totalHabits, completionRate, completedThisWeek, weekData };
  }, [state.records, state.habits.length]);

  return (
    <motion.div
      className="glass-effect p-6 rounded-2xl shadow-sm mb-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Дашборд</h2>

      {/* Основная статистика */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <motion.div
          className="glass-effect p-6 rounded-xl border border-blue-200"
          whileHover={{ scale: 1.02 }}
        >
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-blue-100 rounded-full">
              <CheckCircle className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Выполнено сегодня</p>
              <p className="text-2xl font-bold text-gray-900">{completedToday}</p>
              <p className="text-sm text-gray-500">из {totalHabits} привычек</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="glass-effect p-6 rounded-xl border border-green-200"
          whileHover={{ scale: 1.02 }}
        >
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-green-100 rounded-full">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Прогресс сегодня</p>
              <p className="text-2xl font-bold text-gray-900">{completionRate}%</p>
              <p className="text-sm text-gray-500">завершено</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="glass-effect p-6 rounded-xl border border-purple-200"
          whileHover={{ scale: 1.02 }}
        >
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-purple-100 rounded-full">
              <Calendar className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">За неделю</p>
              <p className="text-2xl font-bold text-gray-900">{completedThisWeek}</p>
              <p className="text-sm text-gray-500">выполнений</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Календарь недели */}
      <div className="glass-effect p-6 rounded-xl mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Активность за неделю</h3>
        <div className="grid grid-cols-7 gap-2">
          {weekData.map(({ day, dayRecords, isToday }, index) => {
            const hasActivity = dayRecords.length > 0;
            
            return (
              <motion.div
                key={index}
                className={`p-3 rounded-lg text-center ${
                  isToday 
                    ? 'bg-blue-100 border-2 border-blue-300' 
                    : hasActivity 
                      ? 'bg-green-100 border border-green-200' 
                      : 'bg-gray-100 border border-gray-200'
                }`}
                whileHover={{ scale: 1.05 }}
              >
                <div className="text-xs text-gray-600 mb-1">
                  {format(day, 'EEE', { locale: ru })}
                </div>
                <div className="text-sm font-semibold text-gray-900">
                  {day.getDate()}
                </div>
                {hasActivity && (
                  <div className="text-xs text-green-600 mt-1">
                    {dayRecords.length}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Story 1.6: Analytics Visualizations */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Аналитика</h2>
        
        {/* Trend Chart */}
        <TrendChart 
          data={analyticsData.trendData} 
          isLoading={isLoadingAnalytics}
        />

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <HeatMap 
            data={analyticsData.heatMapData} 
            isLoading={isLoadingAnalytics}
          />
          
          <CompletionGraph 
            data={analyticsData.monthlyData} 
            isLoading={isLoadingAnalytics}
          />
        </div>

        {/* Streak Visualization */}
        <StreakVisualization 
          data={analyticsData.streakData} 
          isLoading={isLoadingAnalytics}
        />
      </div>
    </motion.div>
  );
});

export default SimpleDashboard;
