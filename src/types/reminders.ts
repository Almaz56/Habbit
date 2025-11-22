// Типы для системы умных напоминаний
export interface SmartReminder {
  id: string;
  habitId: string;
  type: 'time' | 'location' | 'context' | 'smart';
  title: string;
  message: string;
  scheduledFor: Date;
  conditions: ReminderCondition[];
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'pending' | 'sent' | 'completed' | 'dismissed' | 'failed';
  createdAt: Date;
  sentAt?: Date;
  completedAt?: Date;
}

export interface ReminderCondition {
  type: 'time' | 'location' | 'weather' | 'mood' | 'activity' | 'calendar';
  operator: 'equals' | 'contains' | 'greater_than' | 'less_than' | 'between';
  value: any;
  weight: number; // важность условия (0-1)
}

export interface ReminderTemplate {
  id: string;
  name: string;
  category: 'morning' | 'evening' | 'work' | 'health' | 'social' | 'learning';
  conditions: ReminderCondition[];
  message: string;
  timing: {
    hour: number;
    minute: number;
    days: number[]; // 0-6 (воскресенье-суббота)
  };
  personality: 'encouraging' | 'motivational' | 'gentle' | 'challenging';
}

export interface ReminderAnalytics {
  totalSent: number;
  totalCompleted: number;
  completionRate: number;
  bestTimes: { hour: number; completionRate: number }[];
  bestDays: { day: number; completionRate: number }[];
  userPreferences: {
    preferredTone: string;
    preferredTimes: number[];
    preferredDays: number[];
  };
}

// Предустановленные шаблоны напоминаний
export const REMINDER_TEMPLATES: ReminderTemplate[] = [
  {
    id: 'morning_energy',
    name: 'Утренняя энергия',
    category: 'morning',
    conditions: [
      { type: 'time', operator: 'between', value: [7, 9], weight: 0.8 },
      { type: 'weather', operator: 'equals', value: 'sunny', weight: 0.3 }
    ],
    message: '🌅 Доброе утро! Время зарядиться энергией и начать день с хорошей привычки!',
    timing: { hour: 8, minute: 0, days: [1, 2, 3, 4, 5] },
    personality: 'encouraging'
  },
  {
    id: 'work_break',
    name: 'Рабочая пауза',
    category: 'work',
    conditions: [
      { type: 'time', operator: 'between', value: [10, 16], weight: 0.7 },
      { type: 'activity', operator: 'contains', value: 'work', weight: 0.6 }
    ],
    message: '💼 Время для небольшой паузы! Выполните привычку, чтобы перезагрузиться.',
    timing: { hour: 12, minute: 30, days: [1, 2, 3, 4, 5] },
    personality: 'gentle'
  },
  {
    id: 'evening_wind_down',
    name: 'Вечернее расслабление',
    category: 'evening',
    conditions: [
      { type: 'time', operator: 'between', value: [18, 21], weight: 0.9 },
      { type: 'mood', operator: 'equals', value: 'tired', weight: 0.4 }
    ],
    message: '🌙 Вечер - идеальное время для завершения дня с полезной привычкой!',
    timing: { hour: 19, minute: 0, days: [0, 1, 2, 3, 4, 5, 6] },
    personality: 'gentle'
  },
  {
    id: 'weekend_motivation',
    name: 'Выходная мотивация',
    category: 'social',
    conditions: [
      { type: 'time', operator: 'between', value: [9, 12], weight: 0.6 },
      { type: 'time', operator: 'equals', value: [0, 6], weight: 0.8 } // выходные
    ],
    message: '🎉 Выходные - время для себя! Не забудьте о привычках, которые делают вас лучше.',
    timing: { hour: 10, minute: 0, days: [0, 6] },
    personality: 'motivational'
  },
  {
    id: 'health_reminder',
    name: 'Здоровье',
    category: 'health',
    conditions: [
      { type: 'time', operator: 'between', value: [6, 22], weight: 0.5 },
      { type: 'weather', operator: 'equals', value: 'rainy', weight: 0.2 }
    ],
    message: '💪 Ваше здоровье - ваш приоритет! Время для полезной привычки.',
    timing: { hour: 14, minute: 0, days: [1, 2, 3, 4, 5, 6] },
    personality: 'motivational'
  }
];

// Типы контекста для умных напоминаний
export interface ContextData {
  time: Date;
  location?: {
    latitude: number;
    longitude: number;
    address?: string;
  };
  weather?: {
    condition: 'sunny' | 'cloudy' | 'rainy' | 'snowy';
    temperature: number;
    humidity: number;
  };
  mood?: 'happy' | 'tired' | 'stressed' | 'focused' | 'relaxed';
  activity?: 'work' | 'exercise' | 'social' | 'learning' | 'rest';
  calendar?: {
    hasMeetings: boolean;
    nextMeeting?: Date;
    busyLevel: 'low' | 'medium' | 'high';
  };
  device?: {
    batteryLevel: number;
    isCharging: boolean;
    isConnected: boolean;
  };
}

// Story 1.7: Reminder with optimal time analysis
export interface Reminder {
  id: string;
  habitId: string;
  time: string; // HH:mm format
  enabled: boolean;
  type: 'optimal' | 'user-selected';
  optimalTime?: string; // Calculated optimal time (HH:mm)
  createdAt: Date;
  updatedAt: Date;
}

// Настройки пользователя для напоминаний
export interface ReminderSettings {
  enabled: boolean;
  maxPerDay: number;
  quietHours: {
    start: string; // "22:00"
    end: string;   // "07:00"
  };
  preferredTone: 'encouraging' | 'motivational' | 'gentle' | 'challenging';
  smartTiming: boolean; // использовать AI для выбора времени
  contextAware: boolean; // учитывать контекст
  adaptive: boolean; // самообучение
  notifications: {
    push: boolean;
    email: boolean;
    sms: boolean;
  };
}
