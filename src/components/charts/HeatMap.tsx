import { motion } from 'framer-motion';
import { HeatMapData } from '../../services/analyticsService';
import { Flame } from 'lucide-react';

interface HeatMapProps {
  data: HeatMapData[];
  isLoading?: boolean;
}

// Story 1.6: CSS-based heat map visualization
export default function HeatMap({ data, isLoading }: HeatMapProps) {
  if (isLoading) {
    return (
      <div className="glass-effect p-6 rounded-xl">
        <div className="h-48 bg-gray-100 rounded animate-pulse"></div>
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

  const getIntensityColor = (level: number) => {
    if (level === 0) return 'bg-gray-100';
    if (level < 25) return 'bg-green-200';
    if (level < 50) return 'bg-green-400';
    if (level < 75) return 'bg-green-600';
    return 'bg-green-700';
  };

  const getTextColor = (level: number) => {
    if (level < 50) return 'text-gray-700';
    return 'text-white';
  };

  const maxCount = Math.max(...data.map(d => d.count), 1);

  return (
    <motion.div
      className="glass-effect p-6 rounded-xl"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="flex items-center space-x-2 mb-4">
        <Flame className="w-5 h-5 text-orange-600" />
        <h3 className="text-lg font-semibold text-gray-900">Активность по дням недели</h3>
      </div>

      <div className="space-y-3">
        {data.map((item) => (
          <motion.div
            key={item.dayOfWeek}
            className="flex items-center space-x-4"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: item.dayOfWeek * 0.05 }}
          >
            <div className="w-20 text-sm font-medium text-gray-700">
              {item.dayName}
            </div>
            <div className="flex-1 relative">
              <div className="h-8 rounded-lg overflow-hidden bg-gray-100">
                <motion.div
                  className={`h-full ${getIntensityColor(item.activityLevel)} flex items-center justify-end pr-2`}
                  initial={{ width: 0 }}
                  animate={{ width: `${item.activityLevel}%` }}
                  transition={{ duration: 0.5, delay: item.dayOfWeek * 0.05 }}
                >
                  {item.count > 0 && (
                    <span className={`text-xs font-semibold ${getTextColor(item.activityLevel)}`}>
                      {item.count}
                    </span>
                  )}
                </motion.div>
              </div>
            </div>
            <div className="w-12 text-right text-sm text-gray-600">
              {item.activityLevel}%
            </div>
          </motion.div>
        ))}
      </div>

      {/* Legend */}
      <div className="mt-4 pt-4 border-t border-gray-200">
        <div className="flex items-center justify-between text-xs text-gray-600">
          <span>Меньше</span>
          <div className="flex space-x-1">
            <div className="w-4 h-4 bg-gray-100 rounded"></div>
            <div className="w-4 h-4 bg-green-200 rounded"></div>
            <div className="w-4 h-4 bg-green-400 rounded"></div>
            <div className="w-4 h-4 bg-green-600 rounded"></div>
            <div className="w-4 h-4 bg-green-700 rounded"></div>
          </div>
          <span>Больше</span>
        </div>
        <p className="text-xs text-gray-500 mt-2 text-center">
          Максимум: {maxCount} выполнений в день
        </p>
      </div>
    </motion.div>
  );
}

