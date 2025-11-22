import { 
  Badge, 
  Challenge, 
  Title, 
  SpecialItem, 
  Quest, 
  Leaderboard, 
  Achievement,
  LeaderboardEntry,
  BadgeRequirement
} from '../types/gamification';
import { Habit, HabitRecord, UserProgress } from '../types/habit';

class GamificationService {
  private badges: Badge[] = [];
  private challenges: Challenge[] = [];
  private titles: Title[] = [];
  private specialItems: SpecialItem[] = [];
  private quests: Quest[] = [];
  private achievements: Achievement[] = [];

  constructor() {
    this.initializeDefaultContent();
  }

  // Инициализация контента по умолчанию
  private initializeDefaultContent() {
    this.badges = this.createDefaultBadges();
    this.challenges = this.createDefaultChallenges();
    this.titles = this.createDefaultTitles();
    this.specialItems = this.createDefaultItems();
    this.quests = this.createDefaultQuests();
    this.achievements = this.createDefaultAchievements();
  }

  // Создание бейджей по умолчанию
  private createDefaultBadges(): Badge[] {
    return [
      {
        id: 'first_habit',
        name: 'Первые шаги',
        description: 'Создайте свою первую привычку',
        icon: '🌱',
        category: 'milestone',
        rarity: 'common',
        requirements: [{ type: 'habits_completed', value: 1, description: 'Создать 1 привычку' }],
        xpReward: 50,
        isUnlocked: false,
        progress: 0
      },
      {
        id: 'week_streak',
        name: 'Недельный марафон',
        description: 'Выполняйте привычку 7 дней подряд',
        icon: '🔥',
        category: 'streak',
        rarity: 'rare',
        requirements: [{ type: 'streak', value: 7, description: '7 дней подряд' }],
        xpReward: 200,
        isUnlocked: false,
        progress: 0
      },
      {
        id: 'month_streak',
        name: 'Месячный чемпион',
        description: 'Выполняйте привычку 30 дней подряд',
        icon: '🏆',
        category: 'streak',
        rarity: 'epic',
        requirements: [{ type: 'streak', value: 30, description: '30 дней подряд' }],
        xpReward: 1000,
        isUnlocked: false,
        progress: 0
      },
      {
        id: 'century_club',
        name: 'Клуб столетия',
        description: 'Выполняйте привычку 100 дней подряд',
        icon: '💎',
        category: 'streak',
        rarity: 'legendary',
        requirements: [{ type: 'streak', value: 100, description: '100 дней подряд' }],
        xpReward: 5000,
        isUnlocked: false,
        progress: 0
      },
      {
        id: 'habit_master',
        name: 'Мастер привычек',
        description: 'Создайте 10 привычек',
        icon: '🎯',
        category: 'milestone',
        rarity: 'epic',
        requirements: [{ type: 'habits_completed', value: 10, description: 'Создать 10 привычек' }],
        xpReward: 500,
        isUnlocked: false,
        progress: 0
      },
      {
        id: 'xp_collector',
        name: 'Собиратель опыта',
        description: 'Заработайте 1000 очков опыта',
        icon: '⭐',
        category: 'milestone',
        rarity: 'rare',
        requirements: [{ type: 'xp_earned', value: 1000, description: 'Заработать 1000 XP' }],
        xpReward: 100,
        isUnlocked: false,
        progress: 0
      }
    ];
  }

  // Создание челленджей по умолчанию
  private createDefaultChallenges(): Challenge[] {
    return [
      {
        id: 'daily_fitness',
        title: 'Ежедневный фитнес',
        description: 'Выполняйте физические упражнения каждый день',
        type: 'daily',
        category: 'fitness',
        difficulty: 'easy',
        requirements: [
          { type: 'habit_completion', value: 1, description: 'Выполнить 1 физическую привычку' }
        ],
        rewards: [
          { type: 'xp', value: 50, description: '50 XP' },
          { type: 'badge', value: 'daily_fitness_badge', description: 'Бейдж "Ежедневный фитнес"' }
        ],
        startDate: new Date(),
        endDate: new Date(Date.now() + 24 * 60 * 60 * 1000),
        isActive: true,
        isCompleted: false,
        progress: 0,
        participants: 0
      },
      {
        id: 'mindfulness_week',
        title: 'Неделя осознанности',
        description: 'Практикуйте медитацию или осознанность 7 дней подряд',
        type: 'weekly',
        category: 'mindfulness',
        difficulty: 'medium',
        requirements: [
          { type: 'streak_maintained', value: 7, description: '7 дней подряд' }
        ],
        rewards: [
          { type: 'xp', value: 300, description: '300 XP' },
          { type: 'title', value: 'mindfulness_master', description: 'Титул "Мастер осознанности"' }
        ],
        startDate: new Date(),
        endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        isActive: true,
        isCompleted: false,
        progress: 0,
        participants: 0
      }
    ];
  }

  // Создание титулов по умолчанию
  private createDefaultTitles(): Title[] {
    return [
      {
        id: 'beginner',
        name: 'Новичок',
        description: 'Начинающий пользователь',
        icon: '🌱',
        rarity: 'common',
        requirements: [{ type: 'xp_earned', value: 0, description: 'Начальный титул' }],
        isUnlocked: true,
        isEquipped: true
      },
      {
        id: 'habit_builder',
        name: 'Строитель привычек',
        description: 'Создал 5 привычек',
        icon: '🏗️',
        rarity: 'rare',
        requirements: [{ type: 'habits_completed', value: 5, description: 'Создать 5 привычек' }],
        isUnlocked: false,
        isEquipped: false
      },
      {
        id: 'streak_master',
        name: 'Мастер серий',
        description: 'Держал серию 30 дней',
        icon: '🔥',
        rarity: 'epic',
        requirements: [{ type: 'streak', value: 30, description: '30 дней подряд' }],
        isUnlocked: false,
        isEquipped: false
      }
    ];
  }

  // Создание предметов по умолчанию
  private createDefaultItems(): SpecialItem[] {
    return [
      {
        id: 'golden_frame',
        name: 'Золотая рамка',
        description: 'Золотая рамка для профиля',
        icon: '🖼️',
        type: 'frame',
        rarity: 'rare',
        isUnlocked: false,
        isEquipped: false
      },
      {
        id: 'sparkle_effect',
        name: 'Блестящий эффект',
        description: 'Добавляет блеск к аватару',
        icon: '✨',
        type: 'effect',
        rarity: 'epic',
        isUnlocked: false,
        isEquipped: false
      }
    ];
  }

  // Создание квестов по умолчанию
  private createDefaultQuests(): Quest[] {
    return [
      {
        id: 'newcomer_quest',
        title: 'Квест новичка',
        description: 'Изучите основы приложения',
        type: 'main',
        objectives: [
          {
            id: 'create_habit',
            description: 'Создайте свою первую привычку',
            type: 'complete_habit',
            target: 1,
            current: 0,
            isCompleted: false
          },
          {
            id: 'earn_first_xp',
            description: 'Заработайте первые 100 XP',
            type: 'earn_xp',
            target: 100,
            current: 0,
            isCompleted: false
          }
        ],
        rewards: [
          { type: 'xp', value: 200, description: '200 XP' },
          { type: 'badge', value: 'newcomer_badge', description: 'Бейдж новичка' }
        ],
        isCompleted: false,
        isActive: true,
        progress: 0
      }
    ];
  }

  // Создание достижений по умолчанию
  private createDefaultAchievements(): Achievement[] {
    return [
      {
        id: 'early_bird',
        name: 'Ранняя пташка',
        description: 'Выполняйте привычки до 8 утра 7 дней подряд',
        icon: '🐦',
        category: 'milestone',
        rarity: 'rare',
        xpReward: 300,
        isUnlocked: false,
        progress: 0,
        requirements: [{ type: 'streak', value: 7, description: '7 дней подряд до 8 утра' }]
      },
      {
        id: 'night_owl',
        name: 'Ночная сова',
        description: 'Выполняйте привычки после 22:00 7 дней подряд',
        icon: '🦉',
        category: 'milestone',
        rarity: 'rare',
        xpReward: 300,
        isUnlocked: false,
        progress: 0,
        requirements: [{ type: 'streak', value: 7, description: '7 дней подряд после 22:00' }]
      }
    ];
  }

  // Evaluate badge conditions using habit/record data and userProgress
  evaluateBadgeConditions(
    badge: Badge,
    habits: Habit[],
    records: HabitRecord[],
    userProgress: UserProgress | null
  ): { isMet: boolean; progress: number } {
    if (badge.isUnlocked) {
      return { isMet: true, progress: 100 };
    }

    let progress = 0;
    let allRequirementsMet = true;

    for (const requirement of badge.requirements) {
      let currentValue = 0;

      switch (requirement.type) {
        case 'habits_completed':
          currentValue = habits.length;
          break;
        case 'xp_earned':
          currentValue = userProgress?.totalXP || 0;
          break;
        case 'streak':
          // Use streak data from userProgress
          if (userProgress?.streaks) {
            const streakValues = Object.values(userProgress.streaks).map(s => s.currentStreak);
            currentValue = streakValues.length > 0 ? Math.max(...streakValues, 0) : 0;
          }
          break;
        case 'total_days':
          // Calculate total unique days from records
          const uniqueDates = new Set(records.map(r => r.date));
          currentValue = uniqueDates.size;
          break;
        case 'challenge_completed':
          // Not implemented yet, default to 0
          currentValue = 0;
          break;
        case 'social_interaction':
          // Not implemented yet, default to 0
          currentValue = 0;
          break;
      }

      if (currentValue >= requirement.value) {
        progress = Math.max(progress, 100);
      } else {
        const requirementProgress = Math.min((currentValue / requirement.value) * 100, 100);
        progress = Math.max(progress, requirementProgress);
        allRequirementsMet = false;
      }
    }

    return { isMet: allRequirementsMet, progress };
  }

  // Проверка и разблокировка бейджей (enhanced version using userProgress)
  checkBadges(
    habits: Habit[], 
    records: HabitRecord[],
    userProgress: UserProgress | null,
    unlockedBadgeIds: string[] = []
  ): Badge[] {
    const updatedBadges = this.badges.map(badge => {
      // If badge is already unlocked (from localStorage), mark it as unlocked
      if (unlockedBadgeIds.includes(badge.id)) {
        return { ...badge, isUnlocked: true };
      }

      // Skip if already unlocked
      if (badge.isUnlocked) {
        return badge;
      }

      // Evaluate badge conditions
      const evaluation = this.evaluateBadgeConditions(badge, habits, records, userProgress);
      
      const updatedBadge = {
        ...badge,
        progress: evaluation.progress,
        isUnlocked: evaluation.isMet,
        unlockedAt: evaluation.isMet ? new Date() : badge.unlockedAt,
      };

      return updatedBadge;
    });

    return updatedBadges;
  }

  // Legacy method for backward compatibility
  checkBadgesLegacy(habits: Habit[], totalXp: number, streaks: Record<string, number>): Badge[] {
    const updatedBadges = [...this.badges];

    for (const badge of updatedBadges) {
      if (badge.isUnlocked) continue;

      let progress = 0;
      let allRequirementsMet = true;

      for (const requirement of badge.requirements) {
        let currentValue = 0;

        switch (requirement.type) {
          case 'habits_completed':
            currentValue = habits.length;
            break;
          case 'xp_earned':
            currentValue = totalXp;
            break;
          case 'streak':
            currentValue = Math.max(...Object.values(streaks), 0);
            break;
          case 'total_days':
            currentValue = this.calculateTotalDays(habits);
            break;
        }

        if (currentValue >= requirement.value) {
          progress = 100;
        } else {
          progress = Math.min((currentValue / requirement.value) * 100, 100);
          allRequirementsMet = false;
        }
      }

      badge.progress = progress;

      if (allRequirementsMet && !badge.isUnlocked) {
        badge.isUnlocked = true;
        badge.unlockedAt = new Date();
      }
    }

    return updatedBadges;
  }

  // Проверка и разблокировка титулов
  checkTitles(habits: Habit[], totalXp: number, streaks: Record<string, number>): Title[] {
    const updatedTitles = [...this.titles];

    for (const title of updatedTitles) {
      if (title.isUnlocked) continue;

      let allRequirementsMet = true;

      for (const requirement of title.requirements) {
        let currentValue = 0;

        switch (requirement.type) {
          case 'habits_completed':
            currentValue = habits.length;
            break;
          case 'xp_earned':
            currentValue = totalXp;
            break;
          case 'streak':
            currentValue = Math.max(...Object.values(streaks), 0);
            break;
        }

        if (currentValue < requirement.value) {
          allRequirementsMet = false;
          break;
        }
      }

      if (allRequirementsMet) {
        title.isUnlocked = true;
        title.unlockedAt = new Date();
      }
    }

    return updatedTitles;
  }

  // Проверка и разблокировка предметов
  checkItems(_habits: Habit[], totalXp: number, badges: Badge[]): SpecialItem[] {
    const updatedItems = [...this.specialItems];

    for (const item of updatedItems) {
      if (item.isUnlocked) continue;

      // Логика разблокировки предметов на основе достижений
      let shouldUnlock = false;

      switch (item.id) {
        case 'golden_frame':
          shouldUnlock = badges.some(b => b.id === 'month_streak' && b.isUnlocked);
          break;
        case 'sparkle_effect':
          shouldUnlock = totalXp >= 5000;
          break;
      }

      if (shouldUnlock) {
        item.isUnlocked = true;
        item.unlockedAt = new Date();
      }
    }

    return updatedItems;
  }

  // Проверка прогресса квестов
  checkQuests(_habits: Habit[], totalXp: number, completedHabits: number): Quest[] {
    const updatedQuests = [...this.quests];

    for (const quest of updatedQuests) {
      if (quest.isCompleted) continue;

      let totalProgress = 0;
      let allObjectivesCompleted = true;

      for (const objective of quest.objectives) {
        let currentValue = 0;

        switch (objective.type) {
          case 'complete_habit':
            currentValue = completedHabits;
            break;
          case 'earn_xp':
            currentValue = totalXp;
            break;
          case 'unlock_badge':
            currentValue = this.badges.filter(b => b.isUnlocked).length;
            break;
        }

        objective.current = Math.min(currentValue, objective.target);
        objective.isCompleted = currentValue >= objective.target;

        if (!objective.isCompleted) {
          allObjectivesCompleted = false;
        }

        totalProgress += (objective.current / objective.target) * 100;
      }

      quest.progress = totalProgress / quest.objectives.length;

      if (allObjectivesCompleted && !quest.isCompleted) {
        quest.isCompleted = true;
      }
    }

    return updatedQuests;
  }

  // Создание лидерборда
  createLeaderboard(type: string, period: string, userData: any): Leaderboard {
    const entries: LeaderboardEntry[] = [
      {
        rank: 1,
        userId: 'user1',
        username: 'Алексей',
        score: 1500,
        badge: '🏆',
        isCurrentUser: false
      },
      {
        rank: 2,
        userId: 'user2',
        username: 'Мария',
        score: 1200,
        badge: '🥈',
        isCurrentUser: false
      },
      {
        rank: 3,
        userId: 'current',
        username: 'Вы',
        score: userData.totalXp || 0,
        badge: '🥉',
        isCurrentUser: true
      }
    ];

    return {
      id: `${type}_${period}`,
      name: `Лидерборд ${type} - ${period}`,
      type: type as any,
      period: period as any,
      entries,
      userRank: 3,
      userScore: userData.totalXp || 0
    };
  }

  // Вспомогательные методы
  private calculateTotalDays(_habits: Habit[]): number {
    // Логика подсчета общих дней выполнения привычек
    return 0; // Заглушка
  }

  // Получение всех данных
  getAllData() {
    return {
      badges: this.badges,
      challenges: this.challenges,
      titles: this.titles,
      specialItems: this.specialItems,
      quests: this.quests,
      achievements: this.achievements
    };
  }
}

export default GamificationService;
