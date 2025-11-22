// Типы для детальной аналитики

export interface AnalyticsData {
  habits: HabitAnalytics[];
  trends: TrendData[];
  insights: InsightData[];
  correlations: CorrelationData[];
  predictions: PredictionData[];
  performance: PerformanceMetrics;
  timeRange: {
    start: Date;
    end: Date;
    period: 'week' | 'month' | 'quarter' | 'year';
  };
}

export interface HabitAnalytics {
  habitId: string;
  habitName: string;
  completionRate: number;
  streak: {
    current: number;
    longest: number;
    average: number;
  };
  frequency: {
    daily: number;
    weekly: number;
    monthly: number;
  };
  consistency: {
    score: number; // 0-100
    pattern: 'stable' | 'improving' | 'declining' | 'irregular';
  };
  timing: {
    preferredHour: number;
    averageDelay: number; // minutes from scheduled time
    timeVariability: number; // standard deviation
  };
  seasonality: {
    weekday: number[];
    month: number[];
    dayOfMonth: number[];
  };
  correlations: {
    weather: number;
    mood: number;
    otherHabits: { [habitId: string]: number };
  };
}

export interface TrendData {
  id: string;
  name: string;
  type: 'completion_rate' | 'streak_length' | 'consistency' | 'timing';
  data: {
    date: string;
    value: number;
    metadata?: any;
  }[];
  trend: {
    direction: 'up' | 'down' | 'stable';
    strength: number; // 0-1
    confidence: number; // 0-1
  };
  forecast?: {
    nextWeek: number;
    nextMonth: number;
    confidence: number;
  };
}

export interface InsightData {
  id: string;
  type: 'pattern' | 'anomaly' | 'achievement' | 'warning' | 'suggestion';
  title: string;
  description: string;
  confidence: number;
  impact: 'low' | 'medium' | 'high';
  actionable: boolean;
  category: 'performance' | 'behavior' | 'timing' | 'correlation';
  data: any;
  createdAt: Date;
  isRead: boolean;
}

export interface CorrelationData {
  variable1: string;
  variable2: string;
  correlation: number; // -1 to 1
  significance: number; // p-value
  sampleSize: number;
  interpretation: string;
  visualization: {
    type: 'scatter' | 'heatmap' | 'network';
    data: any;
  };
}

export interface PredictionData {
  habitId: string;
  habitName: string;
  prediction: {
    nextWeek: number;
    nextMonth: number;
    nextQuarter: number;
  };
  confidence: {
    nextWeek: number;
    nextMonth: number;
    nextQuarter: number;
  };
  factors: {
    positive: string[];
    negative: string[];
    neutral: string[];
  };
  recommendations: string[];
}

export interface PerformanceMetrics {
  overall: {
    completionRate: number;
    consistency: number;
    improvement: number;
    satisfaction: number;
  };
  habits: {
    bestPerforming: string[];
    needsAttention: string[];
    mostImproved: string[];
    mostDeclined: string[];
  };
  patterns: {
    bestDay: string;
    bestTime: string;
    worstDay: string;
    worstTime: string;
  };
  goals: {
    achieved: number;
    inProgress: number;
    atRisk: number;
  };
}

export interface ChartConfig {
  type: 'line' | 'bar' | 'pie' | 'scatter' | 'heatmap' | 'radar' | 'gauge';
  title: string;
  description?: string;
  data: any;
  options: {
    responsive: boolean;
    maintainAspectRatio: boolean;
    plugins: {
      legend: {
        display: boolean;
        position: 'top' | 'bottom' | 'left' | 'right';
      };
      tooltip: {
        enabled: boolean;
      };
    };
    scales?: {
      x?: any;
      y?: any;
    };
  };
  colors: string[];
  size: {
    width: number;
    height: number;
  };
}

export interface AnalyticsState {
  data: AnalyticsData | null;
  charts: ChartConfig[];
  insights: InsightData[];
  isLoading: boolean;
  error: string | null;
  selectedTimeRange: {
    start: Date;
    end: Date;
    period: 'week' | 'month' | 'quarter' | 'year';
  };
  filters: {
    habits: string[];
    categories: string[];
    metrics: string[];
  };
}

export interface AnalyticsContextType {
  state: AnalyticsState;
  loadAnalytics: (timeRange?: { start: Date; end: Date; period: string }) => Promise<void>;
  generateInsights: () => Promise<void>;
  createChart: (config: ChartConfig) => void;
  updateFilters: (filters: Partial<AnalyticsState['filters']>) => void;
  exportData: (format: 'json' | 'csv' | 'pdf') => Promise<string>;
  markInsightAsRead: (insightId: string) => void;
  getHabitAnalytics: (habitId: string) => HabitAnalytics | null;
  getTrendData: (type: string) => TrendData | null;
  getCorrelations: (habitId: string) => CorrelationData[];
  getPredictions: (habitId: string) => PredictionData | null;
}
