import { motion } from 'framer-motion';
import { useHabits } from '../context/HabitContext';
import { format, startOfWeek, endOfWeek, eachDayOfInterval, isToday } from 'date-fns';
import { ru } from 'date-fns/locale';
import { TrendingUp, Calendar, Target, CheckCircle } from 'lucide-react';

export default function Dashboard() {
  const { state } = useHabits();
  const today = new Date();
  const weekStart = startOfWeek(today, { weekStartsOn: 1 });
  const weekEnd = endOfWeek(today, { weekStartsOn: 1 });
  const weekDays = eachDayOfInterval({ start: weekStart, end: weekEnd });


  // Подсчет статистики
  const totalHabits = state.habits.length;
  const todayCompleted = state.records.filter(
    record => record.date === format(today, 'yyyy-MM-dd') && record.completed
  ).length;
  const weekCompleted = state.records.filter(
    record => {
      const recordDate = new Date(record.date);
      return recordDate >= weekStart && recordDate <= weekEnd && record.completed;
    }
  ).length;

  const completionRate = totalHabits > 0 ? Math.round((todayCompleted / totalHabits) * 100) : 0;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <motion.div
      className="mb-8"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <motion.div
          variants={itemVariants}
          className="glass-effect rounded-2xl p-6 card-hover"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Всего привычек</p>
              <p className="text-3xl font-bold text-gray-900">{totalHabits}</p>
            </div>
            <div className="p-3 bg-primary-100 rounded-xl">
              <Target className="w-6 h-6 text-primary-600" />
            </div>
          </div>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="glass-effect rounded-2xl p-6 card-hover"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Выполнено сегодня</p>
              <p className="text-3xl font-bold text-gray-900">{todayCompleted}</p>
            </div>
            <div className="p-3 bg-success-100 rounded-xl">
              <CheckCircle className="w-6 h-6 text-success-600" />
            </div>
          </div>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="glass-effect rounded-2xl p-6 card-hover"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Выполнено за неделю</p>
              <p className="text-3xl font-bold text-gray-900">{weekCompleted}</p>
            </div>
            <div className="p-3 bg-warning-100 rounded-xl">
              <Calendar className="w-6 h-6 text-warning-600" />
            </div>
          </div>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="glass-effect rounded-2xl p-6 card-hover"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Процент выполнения</p>
              <p className="text-3xl font-bold text-gray-900">{completionRate}%</p>
            </div>
            <div className="p-3 bg-primary-100 rounded-xl">
              <TrendingUp className="w-6 h-6 text-primary-600" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Календарь недели */}
      <motion.div
        variants={itemVariants}
        className="glass-effect rounded-2xl p-6"
      >
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Прогресс за неделю
        </h3>
        <div className="grid grid-cols-7 gap-2">
          {weekDays.map((day, index) => {
            const dayRecords = state.records.filter(
              record => record.date === format(day, 'yyyy-MM-dd') && record.completed
            );
            const isCurrentDay = isToday(day);
            
            return (
              <div
                key={index}
                className={`text-center p-3 rounded-lg ${
                  isCurrentDay 
                    ? 'bg-primary-100 border-2 border-primary-500' 
                    : 'bg-gray-50'
                }`}
              >
                <p className="text-xs font-medium text-gray-600 mb-1">
                  {format(day, 'EEE', { locale: ru })}
                </p>
                <p className="text-sm font-semibold text-gray-900 mb-2">
                  {format(day, 'd')}
                </p>
                <div className="flex justify-center">
                  <div className="w-2 h-2 rounded-full bg-success-500"></div>
                  <span className="text-xs text-gray-600 ml-1">{dayRecords.length}</span>
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>
    </motion.div>
  );
}
