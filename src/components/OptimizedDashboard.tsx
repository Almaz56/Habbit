import { memo, useMemo } from 'react';
import { motion } from 'framer-motion';
import { 
  Target, 
  Calendar, 
  TrendingUp, 
  CheckCircle, 
  Clock,
  Award,
  Zap
} from 'lucide-react';
import { useHabits } from '../context/HabitContext';
// import { useCharacter } from '../context/CharacterContext';
import { usePerformanceOptimization, useLazyLoad } from '../hooks/usePerformanceOptimization';
import { format, startOfWeek, endOfWeek, eachDayOfInterval, isSameDay } from 'date-fns';
import { ru } from 'date-fns/locale';

// Мемоизированный компонент статистики
const StatCard = memo(({ 
  title, 
  value, 
  icon: Icon, 
  color, 
  trend 
}: { 
  title: string; 
  value: string | number; 
  icon: any; 
  color: string; 
  trend?: { value: number; isPositive: boolean }; 
}) => {
  const { ref, isVisible } = useLazyLoad(0.1);
  
  return (
    <motion.div
      ref={ref}
      className="glass-effect p-6 rounded-2xl shadow-sm"
      initial={{ opacity: 0, y: 20 }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ scale: 1.02 }}
    >
      <div className="flex items-center justify-between mb-4">
        <div className={`w-12 h-12 rounded-full ${color} flex items-center justify-center`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        {trend && (
          <div className={`flex items-center space-x-1 text-sm ${
            trend.isPositive ? 'text-green-600' : 'text-red-600'
          }`}>
            <TrendingUp className={`w-4 h-4 ${trend.isPositive ? '' : 'rotate-180'}`} />
            <span>{Math.abs(trend.value)}%</span>
          </div>
        )}
      </div>
      <h3 className="text-2xl font-bold text-gray-900 mb-1">{value}</h3>
      <p className="text-gray-600">{title}</p>
    </motion.div>
  );
});

// Мемоизированный компонент календаря
const WeeklyCalendar = memo(({ 
  records, 
  habits 
}: { 
  records: any[]; 
  habits: any[]; 
}) => {
  const { ref, isVisible } = useLazyLoad(0.1);
  
  // Мемоизируем вычисления календаря
  const calendarData = useMemo(() => {
    const today = new Date();
    const weekStart = startOfWeek(today, { weekStartsOn: 1 });
    const weekEnd = endOfWeek(today, { weekStartsOn: 1 });
    const weekDays = eachDayOfInterval({ start: weekStart, end: weekEnd });
    
    return weekDays.map(day => {
      const dayStr = format(day, 'yyyy-MM-dd');
      const dayRecords = records.filter(r => r.date === dayStr);
      const completionRate = habits.length > 0 ? (dayRecords.length / habits.length) * 100 : 0;
      
      return {
        date: day,
        dayStr,
        completionRate,
        isToday: isSameDay(day, today),
        isPast: day < today
      };
    });
  }, [records, habits]);
  
  return (
    <motion.div
      ref={ref}
      className="glass-effect p-6 rounded-2xl shadow-sm"
      initial={{ opacity: 0, y: 20 }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
        <Calendar className="w-5 h-5 text-blue-600" />
        <span>Неделя</span>
      </h3>
      
      <div className="grid grid-cols-7 gap-2">
        {calendarData.map((day, index) => (
          <motion.div
            key={day.dayStr}
            className={`p-3 rounded-lg text-center ${
              day.isToday 
                ? 'bg-blue-500 text-white' 
                : day.isPast 
                  ? day.completionRate > 0 
                    ? 'bg-green-100 text-green-700' 
                    : 'bg-gray-100 text-gray-500'
                  : 'bg-gray-50 text-gray-400'
            }`}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.05 }}
          >
            <div className="text-xs font-medium">
              {format(day.date, 'EEE', { locale: ru })}
            </div>
            <div className="text-lg font-bold">
              {format(day.date, 'd')}
            </div>
            {day.completionRate > 0 && (
              <div className="text-xs">
                {day.completionRate.toFixed(0)}%
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
});

// Мемоизированный компонент прогресса
const ProgressRing = memo(({ 
  percentage, 
  size = 120, 
  strokeWidth = 8 
}: { 
  percentage: number; 
  size?: number; 
  strokeWidth?: number; 
}) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDasharray = circumference;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;
  
  return (
    <div className="relative">
      <svg width={size} height={size} className="transform -rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          fill="none"
          className="text-gray-200"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          fill="none"
          strokeDasharray={strokeDasharray}
          strokeDashoffset={strokeDashoffset}
          className="text-blue-500 transition-all duration-300"
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-2xl font-bold text-gray-900">
          {Math.round(percentage)}%
        </span>
      </div>
    </div>
  );
});

// Основной компонент дашборда
const OptimizedDashboard = memo(() => {
  const { state: habitState } = useHabits();
  // const { state: characterState } = useCharacter();
  const characterState = { character: null, level: 1, totalXp: 0 };
  const { memoizedCalculations } = usePerformanceOptimization();
  
  // Мемоизируем вычисления статистики
  const stats = useMemo(() => {
    return memoizedCalculations.calculateStats(habitState.habits, habitState.records);
  }, [habitState.habits, habitState.records, memoizedCalculations]);
  
  // Мемоизируем данные для карточек статистики
  const statCards = useMemo(() => [
    {
      title: 'Выполнено сегодня',
      value: `${stats.completedToday}/${stats.totalHabits}`,
      icon: CheckCircle,
      color: 'bg-green-500',
      trend: stats.weeklyStats ? {
        value: Math.round((stats.completedToday / stats.totalHabits) * 100 - 50),
        isPositive: stats.completedToday > 0
      } : undefined
    },
    {
      title: 'Процент выполнения',
      value: `${Math.round(stats.completionRate)}%`,
      icon: Target,
      color: 'bg-blue-500',
      trend: {
        value: Math.round(stats.completionRate - 50),
        isPositive: stats.completionRate > 50
      }
    },
    {
      title: 'Всего привычек',
      value: stats.totalHabits,
      icon: Award,
      color: 'bg-purple-500'
    },
    {
      title: 'Уровень персонажа',
      value: characterState.level,
      icon: Zap,
      color: 'bg-yellow-500'
    }
  ], [stats, characterState.level]);
  
  // Мемоизируем анимации
  const containerVariants = useMemo(() => ({
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }), []);
  
  const itemVariants = useMemo(() => ({
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }), []);
  
  return (
    <motion.div
      className="space-y-8"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      {/* Заголовок */}
      <motion.div variants={itemVariants}>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Добро пожаловать! 👋
        </h1>
        <p className="text-gray-600">
          Отслеживайте свой прогресс и достигайте целей
        </p>
      </motion.div>
      
      {/* Карточки статистики */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        variants={containerVariants}
      >
        {statCards.map((card, index) => (
          <motion.div key={index} variants={itemVariants}>
            <StatCard {...card} />
          </motion.div>
        ))}
      </motion.div>
      
      {/* Основной контент */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Прогресс */}
        <motion.div
          className="lg:col-span-1"
          variants={itemVariants}
        >
          <div className="glass-effect p-6 rounded-2xl shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-blue-600" />
              <span>Общий прогресс</span>
            </h3>
            
            <div className="flex flex-col items-center space-y-4">
              <ProgressRing percentage={stats.completionRate} />
              <div className="text-center">
                <p className="text-sm text-gray-600">Выполнение привычек</p>
                <p className="text-lg font-semibold text-gray-900">
                  {stats.completedToday} из {stats.totalHabits}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
        
        {/* Календарь недели */}
        <motion.div
          className="lg:col-span-2"
          variants={itemVariants}
        >
          <WeeklyCalendar 
            records={habitState.records} 
            habits={habitState.habits} 
          />
        </motion.div>
      </div>
      
      {/* Дополнительная статистика */}
      {stats.weeklyStats && (
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
          variants={containerVariants}
        >
          <motion.div
            className="glass-effect p-6 rounded-2xl shadow-sm"
            variants={itemVariants}
          >
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
              <Clock className="w-5 h-5 text-green-600" />
              <span>За неделю</span>
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Всего выполнено</span>
                <span className="font-semibold">{stats.weeklyStats.total}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Активных дней</span>
                <span className="font-semibold">{stats.weeklyStats.uniqueDays}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Среднее в день</span>
                <span className="font-semibold">
                  {stats.weeklyStats.averagePerDay.toFixed(1)}
                </span>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            className="glass-effect p-6 rounded-2xl shadow-sm"
            variants={itemVariants}
          >
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
              <Award className="w-5 h-5 text-purple-600" />
              <span>Достижения</span>
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Уровень</span>
                <span className="font-semibold">{characterState.level}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Опыт</span>
                <span className="font-semibold">{characterState.totalXp} XP</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">До следующего уровня</span>
                <span className="font-semibold">
                  {Math.max(0, (characterState.level + 1) * 1000 - characterState.totalXp)} XP
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  );
});

OptimizedDashboard.displayName = 'OptimizedDashboard';

export default OptimizedDashboard;
