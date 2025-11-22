// Типы для системы персонажа и геймификации
export interface Character {
  id: string;
  name: string;
  level: number;
  experience: number;
  experienceToNext: number;
  stage: CharacterStage;
  appearance: CharacterAppearance;
  personality: CharacterPersonality;
  stats: CharacterStats;
  achievements: Achievement[];
  createdAt: Date;
  updatedAt: Date;
}

export interface CharacterStage {
  id: string;
  name: string;
  minLevel: number;
  maxLevel: number;
  emoji: string;
  description: string;
  color: string;
  abilities: string[];
}

export interface CharacterAppearance {
  avatar: string;
  color: string;
  accessories: string[];
  background: string;
  mood: 'happy' | 'excited' | 'focused' | 'proud' | 'sleepy';
  emotion: 'happy' | 'encouraging' | 'concerned'; // Story 1.3: Emotion system
}

export interface CharacterPersonality {
  traits: string[];
  motivationStyle: 'achiever' | 'explorer' | 'socializer' | 'killer';
  communicationStyle: 'encouraging' | 'challenging' | 'supportive' | 'analytical';
}

export interface CharacterStats {
  totalHabits: number;
  completedHabits: number;
  currentStreak: number;
  longestStreak: number;
  totalDays: number;
  perfectDays: number;
  consistency: number; // процент последовательности
  growth: number; // скорость роста
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: 'streak' | 'consistency' | 'variety' | 'milestone' | 'special';
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  unlocked: boolean;
  unlockedAt?: Date;
  progress: number;
  maxProgress: number;
  reward: AchievementReward;
}

export interface AchievementReward {
  experience: number;
  title?: string;
  avatar?: string;
  color?: string;
  message: string;
}

export interface LevelReward {
  level: number;
  title: string;
  description: string;
  rewards: {
    experience?: number;
    newAbility?: string;
    avatar?: string;
    color?: string;
    message: string;
  };
}

// Story 1.3: Character progress for localStorage
export interface CharacterProgress {
  level: number;
  totalXP: number;
  emotion: 'happy' | 'encouraging' | 'concerned';
  lastLevelUpDate?: string; // ISO date
}

// Предустановленные стадии персонажа
export const CHARACTER_STAGES: CharacterStage[] = [
  {
    id: 'egg',
    name: 'Новичок',
    minLevel: 1,
    maxLevel: 10,
    emoji: '🥚',
    description: 'Только начинаете свой путь к лучшим привычкам',
    color: '#94a3b8',
    abilities: ['Базовое отслеживание', 'Простые напоминания']
  },
  {
    id: 'chick',
    name: 'Ученик',
    minLevel: 11,
    maxLevel: 25,
    emoji: '🐣',
    description: 'Изучаете основы формирования привычек',
    color: '#fbbf24',
    abilities: ['Анализ паттернов', 'Персональные советы']
  },
  {
    id: 'young',
    name: 'Практик',
    minLevel: 26,
    maxLevel: 50,
    emoji: '🐥',
    description: 'Регулярно практикуете и видите результаты',
    color: '#10b981',
    abilities: ['Предсказание рисков', 'Умные напоминания']
  },
  {
    id: 'eagle',
    name: 'Мастер',
    minLevel: 51,
    maxLevel: 75,
    emoji: '🦅',
    description: 'Мастерски владеете искусством привычек',
    color: '#3b82f6',
    abilities: ['Глубокая аналитика', 'Менторство других']
  },
  {
    id: 'dragon',
    name: 'Легенда',
    minLevel: 76,
    maxLevel: 100,
    emoji: '🐉',
    description: 'Легендарный мастер привычек, вдохновляющий других',
    color: '#8b5cf6',
    abilities: ['Все способности', 'Создание челленджей']
  }
];

// Предустановленные достижения
export const ACHIEVEMENTS: Omit<Achievement, 'unlocked' | 'unlockedAt' | 'progress'>[] = [
  // Серии
  {
    id: 'first_habit',
    title: 'Первые шаги',
    description: 'Создайте свою первую привычку',
    icon: '🎯',
    category: 'milestone',
    rarity: 'common',
    maxProgress: 1,
    reward: { experience: 50, message: 'Отличное начало! 🎉' }
  },
  {
    id: 'week_streak',
    title: 'Неделя силы',
    description: 'Выполняйте привычку 7 дней подряд',
    icon: '🔥',
    category: 'streak',
    rarity: 'rare',
    maxProgress: 7,
    reward: { experience: 200, message: 'Неделя последовательности! 💪' }
  },
  {
    id: 'month_streak',
    title: 'Месяц мастерства',
    description: 'Выполняйте привычку 30 дней подряд',
    icon: '👑',
    category: 'streak',
    rarity: 'epic',
    maxProgress: 30,
    reward: { experience: 1000, message: 'Месяц совершенства! 🏆' }
  },
  {
    id: 'perfect_week',
    title: 'Идеальная неделя',
    description: 'Выполните все привычки каждый день недели',
    icon: '⭐',
    category: 'consistency',
    rarity: 'rare',
    maxProgress: 7,
    reward: { experience: 500, message: 'Идеальная неделя! ✨' }
  },
  {
    id: 'habit_master',
    title: 'Мастер разнообразия',
    description: 'Создайте 10 разных привычек',
    icon: '🎨',
    category: 'variety',
    rarity: 'epic',
    maxProgress: 10,
    reward: { experience: 800, message: 'Мастер разнообразия! 🎨' }
  },
  {
    id: 'century_club',
    title: 'Клуб столетия',
    description: 'Выполните привычку 100 дней подряд',
    icon: '💯',
    category: 'streak',
    rarity: 'legendary',
    maxProgress: 100,
    reward: { experience: 5000, message: 'Легендарная серия! 🐉' }
  }
];

// Награды за уровни
export const LEVEL_REWARDS: LevelReward[] = [
  {
    level: 5,
    title: 'Первые успехи',
    description: 'Вы достигли 5 уровня!',
    rewards: {
      experience: 100,
      newAbility: 'Цветные уведомления',
      message: 'Отлично! Теперь уведомления стали ярче! 🌈'
    }
  },
  {
    level: 10,
    title: 'Переход в ученики',
    description: 'Ваш персонаж эволюционировал!',
    rewards: {
      experience: 200,
      avatar: '🐣',
      newAbility: 'Анализ паттернов',
      message: 'Поздравляем! Теперь вы Ученик! 🐣'
    }
  },
  {
    level: 25,
    title: 'Становление практиком',
    description: 'Вы стали настоящим практиком!',
    rewards: {
      experience: 500,
      avatar: '🐥',
      newAbility: 'Предсказание рисков',
      message: 'Впечатляюще! Теперь вы Практик! 🐥'
    }
  },
  {
    level: 50,
    title: 'Мастерство',
    description: 'Вы достигли уровня мастера!',
    rewards: {
      experience: 1000,
      avatar: '🦅',
      newAbility: 'Глубокая аналитика',
      message: 'Невероятно! Вы стали Мастером! 🦅'
    }
  },
  {
    level: 75,
    title: 'Легенда',
    description: 'Вы стали легендой!',
    rewards: {
      experience: 2000,
      avatar: '🐉',
      newAbility: 'Создание челленджей',
      message: 'Легендарно! Вы стали Драконом! 🐉'
    }
  }
];
