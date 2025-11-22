// Расширенные типы геймификации

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: 'streak' | 'milestone' | 'special' | 'social' | 'challenge';
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  requirements: BadgeRequirement[];
  xpReward: number;
  unlockedAt?: Date;
  isUnlocked: boolean;
  progress: number; // 0-100
}

export interface BadgeRequirement {
  type: 'streak' | 'total_days' | 'habits_completed' | 'xp_earned' | 'challenge_completed' | 'social_interaction';
  value: number;
  description: string;
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  type: 'daily' | 'weekly' | 'monthly' | 'special';
  category: 'fitness' | 'mindfulness' | 'productivity' | 'social' | 'learning';
  difficulty: 'easy' | 'medium' | 'hard' | 'expert';
  requirements: ChallengeRequirement[];
  rewards: ChallengeReward[];
  startDate: Date;
  endDate: Date;
  isActive: boolean;
  isCompleted: boolean;
  progress: number; // 0-100
  participants: number;
  maxParticipants?: number;
}

export interface ChallengeRequirement {
  type: 'habit_completion' | 'streak_maintained' | 'xp_earned' | 'social_action';
  value: number;
  description: string;
}

export interface ChallengeReward {
  type: 'xp' | 'badge' | 'title' | 'special_item';
  value: number | string;
  description: string;
}

export interface Title {
  id: string;
  name: string;
  description: string;
  icon: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  requirements: BadgeRequirement[];
  unlockedAt?: Date;
  isUnlocked: boolean;
  isEquipped: boolean;
}

export interface SpecialItem {
  id: string;
  name: string;
  description: string;
  icon: string;
  type: 'background' | 'frame' | 'effect' | 'companion';
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  unlockedAt?: Date;
  isUnlocked: boolean;
  isEquipped: boolean;
}

export interface Leaderboard {
  id: string;
  name: string;
  type: 'xp' | 'streaks' | 'habits' | 'challenges';
  period: 'daily' | 'weekly' | 'monthly' | 'all_time';
  entries: LeaderboardEntry[];
  userRank?: number;
  userScore?: number;
}

export interface LeaderboardEntry {
  rank: number;
  userId: string;
  username: string;
  avatar?: string;
  score: number;
  badge?: string;
  isCurrentUser: boolean;
}

export interface Quest {
  id: string;
  title: string;
  description: string;
  type: 'main' | 'side' | 'daily' | 'weekly';
  objectives: QuestObjective[];
  rewards: QuestReward[];
  isCompleted: boolean;
  isActive: boolean;
  progress: number; // 0-100
  expiresAt?: Date;
}

export interface QuestObjective {
  id: string;
  description: string;
  type: 'complete_habit' | 'earn_xp' | 'unlock_badge' | 'complete_challenge';
  target: number;
  current: number;
  isCompleted: boolean;
}

export interface QuestReward {
  type: 'xp' | 'badge' | 'title' | 'item';
  value: number | string;
  description: string;
}

export interface GamificationState {
  badges: Badge[];
  challenges: Challenge[];
  titles: Title[];
  specialItems: SpecialItem[];
  quests: Quest[];
  leaderboards: Leaderboard[];
  totalXp: number;
  level: number;
  currentTitle?: string;
  equippedItems: string[];
  achievements: Achievement[];
  isLoading: boolean;
  error: string | null;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: 'milestone' | 'streak' | 'social' | 'special';
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  xpReward: number;
  unlockedAt?: Date;
  isUnlocked: boolean;
  progress: number;
  requirements: BadgeRequirement[];
}

export interface GamificationContextType {
  state: GamificationState;
  unlockBadge: (badgeId: string) => void;
  completeChallenge: (challengeId: string) => void;
  unlockTitle: (titleId: string) => void;
  equipTitle: (titleId: string) => void;
  unlockItem: (itemId: string) => void;
  equipItem: (itemId: string) => void;
  completeQuest: (questId: string) => void;
  getLeaderboard: (type: string, period: string) => Promise<Leaderboard>;
  checkAchievements: () => void;
  getUnlockedBadges: () => Badge[];
  getActiveChallenges: () => Challenge[];
  getAvailableQuests: () => Quest[];
}
