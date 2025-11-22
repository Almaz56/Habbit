import { motion } from 'framer-motion';
import { MonthlyCompletionData } from '../../services/analyticsService';
import { format, parseISO } from 'date-fns';
import { ru } from 'date-fns/locale';
import { Calendar } from 'lucide-react';

interface CompletionGraphProps {
  data: MonthlyCompletionData[];
  isLoading?: boolean;
}

// Story 1.6: Bar chart for monthly completion
export default function CompletionGraph({ data, isLoading }: CompletionGraphProps) {
  if (isLoading) {
    return (
      <div className="glass-effect p-6 rounded-xl">
        <div className="h-64 bg-gray-100 rounded animate-pulse"></div>
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className="glass-effect p-6 rounded-xl text-center">
        <p className="text-gray-500">Недостаточно данных для отображения</p>
      </div>
    );
  }

  const maxCompleted = Math.max(...data.map(d => d.completed), 1);
  const height = 200;

  return (
    <motion.div
      className="glass-effect p-6 rounded-xl"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="flex items-center space-x-2 mb-4">
        <Calendar className="w-5 h-5 text-purple-600" />
        <h3 className="text-lg font-semibold text-gray-900">
          Прогресс за {format(parseISO(data[0].date), 'LLLL yyyy', { locale: ru })}
        </h3>
      </div>

      <div className="overflow-x-auto">
        <div className="flex items-end space-x-1" style={{ minWidth: `${data.length * 24}px` }}>
          {data.map((item, index) => {
            const barHeight = maxCompleted > 0 ? (item.completed / maxCompleted) * height : 0;
            const date = parseISO(item.date);
            const isToday = format(date, 'yyyy-MM-dd') === format(new Date(), 'yyyy-MM-dd');

            return (
              <motion.div
                key={index}
                className="flex flex-col items-center flex-shrink-0"
                style={{ width: '20px' }}
                initial={{ opacity: 0, scaleY: 0 }}
                animate={{ opacity: 1, scaleY: 1 }}
                transition={{ delay: index * 0.01, duration: 0.3 }}
              >
                <div className="relative w-full" style={{ height: `${height}px` }}>
                  <motion.div
                    className={`w-full rounded-t ${
                      isToday
                        ? 'bg-purple-600'
                        : item.completed > 0
                        ? 'bg-purple-400'
                        : 'bg-gray-200'
                    }`}
                    style={{ height: `${barHeight}px` }}
                    initial={{ height: 0 }}
                    animate={{ height: barHeight }}
                    transition={{ delay: index * 0.01, duration: 0.3 }}
                    whileHover={{ opacity: 0.8 }}
                  />
                  {item.completed > 0 && (
                    <div className="absolute top-2 left-1/2 transform -translate-x-1/2 text-xs font-semibold text-white">
                      {item.completed}
                    </div>
                  )}
                </div>
                <div className={`text-xs mt-1 ${isToday ? 'font-bold text-purple-600' : 'text-gray-600'}`}>
                  {format(date, 'd')}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Summary */}
      <div className="mt-4 pt-4 border-t border-gray-200">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-sm text-gray-600">Всего дней</p>
            <p className="text-lg font-bold text-gray-900">{data.length}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">С выполнением</p>
            <p className="text-lg font-bold text-gray-900">
              {data.filter(d => d.completed > 0).length}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Всего выполнено</p>
            <p className="text-lg font-bold text-gray-900">
              {data.reduce((sum, d) => sum + d.completed, 0)}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

