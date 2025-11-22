import { motion } from 'framer-motion';
import { TrendDataPoint } from '../../services/analyticsService';
import { format, parseISO } from 'date-fns';
import { ru } from 'date-fns/locale';
import { TrendingUp } from 'lucide-react';

interface TrendChartProps {
  data: TrendDataPoint[];
  isLoading?: boolean;
}

// Story 1.6: Simple SVG-based trend chart
export default function TrendChart({ data, isLoading }: TrendChartProps) {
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
        <p className="text-gray-500">Недостаточно данных для отображения тренда</p>
      </div>
    );
  }

  const width = 600;
  const height = 200;
  const padding = { top: 20, right: 20, bottom: 40, left: 50 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  const maxRate = Math.max(...data.map(d => d.completionRate), 100);
  const minRate = 0;

  // Calculate points for line
  const points = data.map((point, index) => {
    const x = (index / (data.length - 1)) * chartWidth + padding.left;
    const y = chartHeight - ((point.completionRate - minRate) / (maxRate - minRate)) * chartHeight + padding.top;
    return { x, y, ...point };
  });

  // Create path for line
  const pathData = points.map((point, index) => 
    `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`
  ).join(' ');

  // Create area path (for gradient fill)
  const areaPath = `${pathData} L ${points[points.length - 1].x} ${height - padding.bottom} L ${points[0].x} ${height - padding.bottom} Z`;

  return (
    <motion.div
      className="glass-effect p-6 rounded-xl"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="flex items-center space-x-2 mb-4">
        <TrendingUp className="w-5 h-5 text-blue-600" />
        <h3 className="text-lg font-semibold text-gray-900">Тренд выполнения (30 дней)</h3>
      </div>
      
      <div className="overflow-x-auto">
        <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="w-full">
          {/* Gradient for area */}
          <defs>
            <linearGradient id="trendGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.05" />
            </linearGradient>
          </defs>

          {/* Grid lines */}
          {[0, 25, 50, 75, 100].map(rate => {
            const y = chartHeight - ((rate - minRate) / (maxRate - minRate)) * chartHeight + padding.top;
            return (
              <g key={rate}>
                <line
                  x1={padding.left}
                  y1={y}
                  x2={width - padding.right}
                  y2={y}
                  stroke="#E5E7EB"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />
                <text
                  x={padding.left - 10}
                  y={y + 4}
                  textAnchor="end"
                  fontSize="12"
                  fill="#6B7280"
                >
                  {rate}%
                </text>
              </g>
            );
          })}

          {/* Area fill */}
          <path
            d={areaPath}
            fill="url(#trendGradient)"
          />

          {/* Line */}
          <path
            d={pathData}
            fill="none"
            stroke="#3B82F6"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Data points */}
          {points.map((point, index) => (
            <circle
              key={index}
              cx={point.x}
              cy={point.y}
              r="4"
              fill="#3B82F6"
              className="hover:r-6 transition-all"
            />
          ))}

          {/* X-axis labels (show every 5 days) */}
          {data.map((point, index) => {
            if (index % 5 !== 0 && index !== data.length - 1) return null;
            const x = (index / (data.length - 1)) * chartWidth + padding.left;
            const date = parseISO(point.date);
            return (
              <text
                key={index}
                x={x}
                y={height - padding.bottom + 20}
                textAnchor="middle"
                fontSize="10"
                fill="#6B7280"
              >
                {format(date, 'd MMM', { locale: ru })}
              </text>
            );
          })}
        </svg>
      </div>

      {/* Summary stats */}
      <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-gray-200">
        <div className="text-center">
          <p className="text-sm text-gray-600">Средний %</p>
          <p className="text-lg font-bold text-gray-900">
            {Math.round(data.reduce((sum, d) => sum + d.completionRate, 0) / data.length)}%
          </p>
        </div>
        <div className="text-center">
          <p className="text-sm text-gray-600">Максимум</p>
          <p className="text-lg font-bold text-gray-900">{maxRate}%</p>
        </div>
        <div className="text-center">
          <p className="text-sm text-gray-600">Минимум</p>
          <p className="text-lg font-bold text-gray-900">
            {Math.min(...data.map(d => d.completionRate))}%
          </p>
        </div>
      </div>
    </motion.div>
  );
}

