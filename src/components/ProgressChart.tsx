import { motion } from 'framer-motion';
import { TrendingUp, Calendar, BarChart3 } from 'lucide-react';
import { useHabits } from '../context/HabitContext';
import { useCharacter } from '../context/CharacterContext';
import { format, startOfWeek, endOfWeek, eachDayOfInterval, subDays, isSameDay, parseISO } from 'date-fns';
import { ru } from 'date-fns/locale';

export default function ProgressChart() {
  console.log('📊 ProgressChart: Рендеринг компонента');
  let state, characterState;
  
  try {
    const habitsContext = useHabits();
    state = habitsContext.state;
    console.log('📊 ProgressChart: HabitContext загружен', { habitsCount: state.habits.length });
  } catch (error) {
    console.error('❌ ProgressChart: Ошибка HabitContext', error);
    return (
      <div className="glass-effect p-6 rounded-2xl shadow-sm bg-red-50 border-2 border-red-300">
        <h2 className="text-2xl font-bold text-red-900 mb-2">Ошибка загрузки аналитики</h2>
        <p className="text-red-700">HabitContext не доступен: {String(error)}</p>
      </div>
    );
  }
  
  try {
    const characterContext = useCharacter();
    characterState = characterContext.state;
    console.log('📊 ProgressChart: CharacterContext загружен', { hasCharacter: !!characterState.character });
  } catch (error) {
    console.error('❌ ProgressChart: Ошибка CharacterContext', error);
    characterState = { character: null };
  }

  // Данные за последние 7 дней
  const today = new Date();
  const weekStart = startOfWeek(today, { weekStartsOn: 1 });
  const weekEnd = endOfWeek(today, { weekStartsOn: 1 });
  const weekDays = eachDayOfInterval({ start: weekStart, end: weekEnd });

  // Данные за последние 30 дней
  const monthStart = subDays(today, 30);
  const monthDays = Array.from({ length: 30 }, (_, i) => subDays(today, 29 - i));

  // Подсчет выполненных привычек по дням за неделю
  const weekData = weekDays.map(day => {
    const dayRecords = state.records.filter(record => {
      const recordDate = parseISO(record.date);
      return isSameDay(recordDate, day);
    });
    return {
      date: day,
      count: dayRecords.length,
      label: format(day, 'EEE', { locale: ru })
    };
  });

  // Подсчет выполненных привычек по дням за месяц (группировка по неделям)
  const monthData = Array.from({ length: 4 }, (_, weekIndex) => {
    const weekStart = subDays(today, 30 - (weekIndex * 7));
    const weekRecords = state.records.filter(record => {
      const recordDate = parseISO(record.date);
      return recordDate >= weekStart && recordDate < subDays(weekStart, -7);
    });
    return {
      week: `Неделя ${weekIndex + 1}`,
      count: weekRecords.length,
      average: Math.round(weekRecords.length / 7)
    };
  }).reverse();

  const maxWeekCount = Math.max(...weekData.map(d => d.count), 1);
  const maxMonthCount = Math.max(...monthData.map(d => d.count), 1);

  // Статистика
  const totalCompleted = state.records.length;
  const averagePerDay = totalCompleted > 0 ? Math.round(totalCompleted / 30) : 0;
  const bestDay = weekData.reduce((best, current) => 
    current.count > best.count ? current : best, weekData[0] || { count: 0, label: '' }
  );

  return (
    <motion.div
      className="glass-effect p-6 rounded-2xl shadow-sm"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
        <BarChart3 className="w-6 h-6 mr-2 text-blue-600" />
        Аналитика прогресса
      </h2>

      {/* Статистика */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-blue-50 p-4 rounded-xl">
          <div className="flex items-center space-x-2 mb-2">
            <TrendingUp className="w-5 h-5 text-blue-600" />
            <span className="text-sm text-gray-600">Всего выполнено</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">{totalCompleted}</p>
          <p className="text-xs text-gray-500">за все время</p>
        </div>

        <div className="bg-green-50 p-4 rounded-xl">
          <div className="flex items-center space-x-2 mb-2">
            <Calendar className="w-5 h-5 text-green-600" />
            <span className="text-sm text-gray-600">Среднее в день</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">{averagePerDay}</p>
          <p className="text-xs text-gray-500">за последний месяц</p>
        </div>

        <div className="bg-purple-50 p-4 rounded-xl">
          <div className="flex items-center space-x-2 mb-2">
            <TrendingUp className="w-5 h-5 text-purple-600" />
            <span className="text-sm text-gray-600">Лучший день</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">{bestDay.count}</p>
          <p className="text-xs text-gray-500">{bestDay.label}</p>
        </div>
      </div>

      {/* График за неделю */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Прогресс за неделю</h3>
        <div className="flex items-end justify-between space-x-2 h-40">
          {weekData.map((day, index) => {
            const height = maxWeekCount > 0 ? (day.count / maxWeekCount) * 100 : 0;
            return (
              <div key={index} className="flex-1 flex flex-col items-center">
                <div className="relative w-full h-32 flex items-end justify-center">
                  <motion.div
                    className="w-full bg-gradient-to-t from-blue-500 to-blue-300 rounded-t-lg"
                    initial={{ height: 0 }}
                    animate={{ height: `${height}%` }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    style={{ minHeight: height > 0 ? '4px' : '0' }}
                  />
                </div>
                <div className="mt-2 text-center">
                  <p className="text-xs font-medium text-gray-900">{day.count}</p>
                  <p className="text-xs text-gray-500 mt-1">{day.label}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* График за месяц (по неделям) */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Прогресс за месяц</h3>
        <div className="space-y-3">
          {monthData.map((week, index) => {
            const width = maxMonthCount > 0 ? (week.count / maxMonthCount) * 100 : 0;
            return (
              <div key={index} className="space-y-1">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-gray-700">{week.week}</span>
                  <span className="text-sm text-gray-600">{week.count} выполнений</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-4">
                  <motion.div
                    className="h-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${width}%` }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Прогресс персонажа */}
      {characterState.character && (
        <div className="mt-8 pt-6 border-t border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Прогресс персонажа</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{characterState.character.level}</div>
              <div className="text-xs text-gray-600">Уровень</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{characterState.character.experience}</div>
              <div className="text-xs text-gray-600">Всего XP</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">{characterState.character.stats.currentStreak}</div>
              <div className="text-xs text-gray-600">Текущая серия</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">{Math.round(characterState.character.stats.consistency)}%</div>
              <div className="text-xs text-gray-600">Последовательность</div>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
}

