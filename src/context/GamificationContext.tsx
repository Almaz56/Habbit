import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { 
  GamificationState, 
  GamificationContextType, 
  Badge, 
  Challenge, 
  Title, 
  SpecialItem, 
  Quest, 
  Leaderboard,
  Achievement
} from '../types/gamification';
import GamificationService from '../services/gamificationService';
import { useHabits } from './HabitContext';
import { useCharacter } from './CharacterContext';

// Начальное состояние
const initialState: GamificationState = {
  badges: [],
  challenges: [],
  titles: [],
  specialItems: [],
  quests: [],
  leaderboards: [],
  totalXp: 0,
  level: 1,
  currentTitle: 'beginner',
  equippedItems: [],
  achievements: [],
  isLoading: false,
  error: null
};

// Типы действий
type GamificationAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'SET_BADGES'; payload: Badge[] }
  | { type: 'SET_CHALLENGES'; payload: Challenge[] }
  | { type: 'SET_TITLES'; payload: Title[] }
  | { type: 'SET_SPECIAL_ITEMS'; payload: SpecialItem[] }
  | { type: 'SET_QUESTS'; payload: Quest[] }
  | { type: 'SET_LEADERBOARDS'; payload: Leaderboard[] }
  | { type: 'SET_ACHIEVEMENTS'; payload: Achievement[] }
  | { type: 'UPDATE_TOTAL_XP'; payload: number }
  | { type: 'UPDATE_LEVEL'; payload: number }
  | { type: 'SET_CURRENT_TITLE'; payload: string }
  | { type: 'SET_EQUIPPED_ITEMS'; payload: string[] }
  | { type: 'UNLOCK_BADGE'; payload: string }
  | { type: 'COMPLETE_CHALLENGE'; payload: string }
  | { type: 'UNLOCK_TITLE'; payload: string }
  | { type: 'EQUIP_TITLE'; payload: string }
  | { type: 'UNLOCK_ITEM'; payload: string }
  | { type: 'EQUIP_ITEM'; payload: string }
  | { type: 'COMPLETE_QUEST'; payload: string };

// Редьюсер
function gamificationReducer(state: GamificationState, action: GamificationAction): GamificationState {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    
    case 'SET_BADGES':
      return { ...state, badges: action.payload };
    
    case 'SET_CHALLENGES':
      return { ...state, challenges: action.payload };
    
    case 'SET_TITLES':
      return { ...state, titles: action.payload };
    
    case 'SET_SPECIAL_ITEMS':
      return { ...state, specialItems: action.payload };
    
    case 'SET_QUESTS':
      return { ...state, quests: action.payload };
    
    case 'SET_LEADERBOARDS':
      return { ...state, leaderboards: action.payload };
    
    case 'SET_ACHIEVEMENTS':
      return { ...state, achievements: action.payload };
    
    case 'UPDATE_TOTAL_XP':
      return { ...state, totalXp: action.payload };
    
    case 'UPDATE_LEVEL':
      return { ...state, level: action.payload };
    
    case 'SET_CURRENT_TITLE':
      return { ...state, currentTitle: action.payload };
    
    case 'SET_EQUIPPED_ITEMS':
      return { ...state, equippedItems: action.payload };
    
    case 'UNLOCK_BADGE':
      return {
        ...state,
        badges: state.badges.map(badge =>
          badge.id === action.payload
            ? { ...badge, isUnlocked: true, unlockedAt: new Date() }
            : badge
        )
      };
    
    case 'COMPLETE_CHALLENGE':
      return {
        ...state,
        challenges: state.challenges.map(challenge =>
          challenge.id === action.payload
            ? { ...challenge, isCompleted: true, progress: 100 }
            : challenge
        )
      };
    
    case 'UNLOCK_TITLE':
      return {
        ...state,
        titles: state.titles.map(title =>
          title.id === action.payload
            ? { ...title, isUnlocked: true, unlockedAt: new Date() }
            : title
        )
      };
    
    case 'EQUIP_TITLE':
      return {
        ...state,
        titles: state.titles.map(title => ({
          ...title,
          isEquipped: title.id === action.payload
        })),
        currentTitle: action.payload
      };
    
    case 'UNLOCK_ITEM':
      return {
        ...state,
        specialItems: state.specialItems.map(item =>
          item.id === action.payload
            ? { ...item, isUnlocked: true, unlockedAt: new Date() }
            : item
        )
      };
    
    case 'EQUIP_ITEM':
      return {
        ...state,
        specialItems: state.specialItems.map(item => ({
          ...item,
          isEquipped: item.id === action.payload
        })),
        equippedItems: state.equippedItems.includes(action.payload)
          ? state.equippedItems.filter(id => id !== action.payload)
          : [...state.equippedItems, action.payload]
      };
    
    case 'COMPLETE_QUEST':
      return {
        ...state,
        quests: state.quests.map(quest =>
          quest.id === action.payload
            ? { ...quest, isCompleted: true, progress: 100 }
            : quest
        )
      };
    
    default:
      return state;
  }
}

// Создание контекста
const GamificationContext = createContext<GamificationContextType | undefined>(undefined);

// Провайдер
export function GamificationProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(gamificationReducer, initialState);
  const { state: habitState, addNotification, setGamificationRef } = useHabits();
  const { state: characterState, addExperience } = useCharacter();
  const gamificationService = new GamificationService();

  // Загрузка данных при инициализации
  useEffect(() => {
    loadGamificationData();
  }, []);

  // Обновление данных при изменении привычек
  useEffect(() => {
    if (habitState.habits.length > 0) {
      checkAllAchievements();
    }
  }, [habitState.habits, characterState.totalXp]);

  // Регистрация рефов для интеграции с HabitContext (после определения checkAllAchievements)
  useEffect(() => {
    setGamificationRef({
      checkAchievements: checkAllAchievements
    });
  }, [setGamificationRef]);

  const loadGamificationData = async () => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      
      const data = gamificationService.getAllData();
      
      dispatch({ type: 'SET_BADGES', payload: data.badges });
      dispatch({ type: 'SET_CHALLENGES', payload: data.challenges });
      dispatch({ type: 'SET_TITLES', payload: data.titles });
      dispatch({ type: 'SET_SPECIAL_ITEMS', payload: data.specialItems });
      dispatch({ type: 'SET_QUESTS', payload: data.quests });
      dispatch({ type: 'SET_ACHIEVEMENTS', payload: data.achievements });
      
      // Загружаем сохраненные данные из localStorage
      const savedData = localStorage.getItem('gamificationData');
      const savedUnlockedBadges = localStorage.getItem('userBadges');
      const unlockedBadgeIds = savedUnlockedBadges ? JSON.parse(savedUnlockedBadges) : [];
      
      // Mark badges as unlocked if they're in localStorage
      const badgesWithUnlocked = data.badges.map(badge => {
        if (unlockedBadgeIds.includes(badge.id)) {
          return { ...badge, isUnlocked: true };
        }
        return badge;
      });
      
      if (savedData) {
        const parsed = JSON.parse(savedData);
        dispatch({ type: 'SET_BADGES', payload: parsed.badges || badgesWithUnlocked });
        dispatch({ type: 'SET_TITLES', payload: parsed.titles || data.titles });
        dispatch({ type: 'SET_SPECIAL_ITEMS', payload: parsed.specialItems || data.specialItems });
        dispatch({ type: 'SET_QUESTS', payload: parsed.quests || data.quests });
        dispatch({ type: 'SET_ACHIEVEMENTS', payload: parsed.achievements || data.achievements });
        dispatch({ type: 'UPDATE_TOTAL_XP', payload: parsed.totalXp || 0 });
        dispatch({ type: 'UPDATE_LEVEL', payload: parsed.level || 1 });
        dispatch({ type: 'SET_CURRENT_TITLE', payload: parsed.currentTitle || 'beginner' });
        dispatch({ type: 'SET_EQUIPPED_ITEMS', payload: parsed.equippedItems || [] });
      } else {
        dispatch({ type: 'SET_BADGES', payload: badgesWithUnlocked });
      }
      
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Ошибка загрузки данных геймификации' });
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  const checkAllAchievements = () => {
    const startTime = performance.now();
    const streaks = calculateStreaks();
    const oldBadges = [...state.badges];
    
    // Get unlocked badge IDs from localStorage
    const savedUnlockedBadges = localStorage.getItem('userBadges');
    const unlockedBadgeIds = savedUnlockedBadges ? JSON.parse(savedUnlockedBadges) : [];
    
    // Get userProgress from habitState (from Story 1.1)
    const userProgress = habitState.userProgress;
    
    // Use new checkBadges method with userProgress
    const updatedBadges = gamificationService.checkBadges(
      habitState.habits,
      habitState.records,
      userProgress,
      unlockedBadgeIds
    );
    
    const updatedTitles = gamificationService.checkTitles(habitState.habits, characterState.totalXp, streaks);
    const updatedItems = gamificationService.checkItems(habitState.habits, characterState.totalXp, updatedBadges);
    const completedHabits = habitState.habits.reduce((total, habit) => {
      return total + (habitState.records.filter(r => r.habitId === habit.id).length);
    }, 0);
    const updatedQuests = gamificationService.checkQuests(habitState.habits, characterState.totalXp, completedHabits);

    // Проверяем новые разблокированные бейджи для уведомлений
    const newlyUnlockedBadges = updatedBadges.filter(
      badge => {
        const oldBadge = oldBadges.find(b => b.id === badge.id);
        return badge.isUnlocked && (!oldBadge || !oldBadge.isUnlocked);
      }
    );
    
    // Сохраняем разблокированные бейджи в localStorage
    if (newlyUnlockedBadges.length > 0) {
      const newUnlockedIds = newlyUnlockedBadges.map(b => b.id);
      const allUnlockedIds = [...new Set([...unlockedBadgeIds, ...newUnlockedIds])];
      localStorage.setItem('userBadges', JSON.stringify(allUnlockedIds));
    }
    
    // Добавляем уведомления о новых бейджах
    if (newlyUnlockedBadges.length > 0 && addNotification) {
      newlyUnlockedBadges.forEach(badge => {
        addNotification({
          type: 'success',
          title: '🎉 Бейдж разблокирован!',
          message: `Вы получили бейдж "${badge.name}"! +${badge.xpReward} XP`,
          duration: 5000
        });
        
        // Начисляем XP за бейдж персонажу
        if (addExperience) {
          setTimeout(() => {
            addExperience(badge.xpReward, `Бейдж: ${badge.name}`);
          }, 100);
        }
      });
    }

    dispatch({ type: 'SET_BADGES', payload: updatedBadges });
    dispatch({ type: 'SET_TITLES', payload: updatedTitles });
    dispatch({ type: 'SET_SPECIAL_ITEMS', payload: updatedItems });
    dispatch({ type: 'SET_QUESTS', payload: updatedQuests });
    
    // Сохраняем данные
    saveGamificationData();
    
    // Performance check (should be <100ms)
    const endTime = performance.now();
    const duration = endTime - startTime;
    if (duration > 100) {
      console.warn(`Badge checking took ${duration.toFixed(2)}ms (target: <100ms)`);
    }
  };

  const calculateStreaks = (): Record<string, number> => {
    const streaks: Record<string, number> = {};
    
    for (const habit of habitState.habits) {
      const habitRecords = habitState.records
        .filter(r => r.habitId === habit.id)
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
      
      let currentStreak = 0;
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      for (let i = 0; i < habitRecords.length; i++) {
        const recordDate = new Date(habitRecords[i].date);
        recordDate.setHours(0, 0, 0, 0);
        
        const expectedDate = new Date(today);
        expectedDate.setDate(today.getDate() - i);
        
        if (recordDate.getTime() === expectedDate.getTime()) {
          currentStreak++;
        } else {
          break;
        }
      }
      
      streaks[habit.id] = currentStreak;
    }
    
    return streaks;
  };

  const saveGamificationData = () => {
    const dataToSave = {
      badges: state.badges,
      titles: state.titles,
      specialItems: state.specialItems,
      quests: state.quests,
      achievements: state.achievements,
      totalXp: characterState.totalXp,
      level: characterState.level,
      currentTitle: state.currentTitle,
      equippedItems: state.equippedItems
    };
    
    localStorage.setItem('gamificationData', JSON.stringify(dataToSave));
  };

  // Функции контекста
  const unlockBadge = (badgeId: string) => {
    dispatch({ type: 'UNLOCK_BADGE', payload: badgeId });
    saveGamificationData();
  };

  const completeChallenge = (challengeId: string) => {
    dispatch({ type: 'COMPLETE_CHALLENGE', payload: challengeId });
    saveGamificationData();
  };

  const unlockTitle = (titleId: string) => {
    dispatch({ type: 'UNLOCK_TITLE', payload: titleId });
    saveGamificationData();
  };

  const equipTitle = (titleId: string) => {
    dispatch({ type: 'EQUIP_TITLE', payload: titleId });
    saveGamificationData();
  };

  const unlockItem = (itemId: string) => {
    dispatch({ type: 'UNLOCK_ITEM', payload: itemId });
    saveGamificationData();
  };

  const equipItem = (itemId: string) => {
    dispatch({ type: 'EQUIP_ITEM', payload: itemId });
    saveGamificationData();
  };

  const completeQuest = (questId: string) => {
    dispatch({ type: 'COMPLETE_QUEST', payload: questId });
    saveGamificationData();
  };

  const getLeaderboard = async (type: string, period: string): Promise<Leaderboard> => {
    const leaderboard = gamificationService.createLeaderboard(type, period, {
      totalXp: characterState.totalXp,
      level: characterState.level
    });
    
    dispatch({ type: 'SET_LEADERBOARDS', payload: [...state.leaderboards, leaderboard] });
    return leaderboard;
  };

  const checkAchievements = () => {
    checkAllAchievements();
  };

  const getUnlockedBadges = (): Badge[] => {
    return state.badges.filter(badge => badge.isUnlocked);
  };

  const getActiveChallenges = (): Challenge[] => {
    return state.challenges.filter(challenge => challenge.isActive && !challenge.isCompleted);
  };

  const getAvailableQuests = (): Quest[] => {
    return state.quests.filter(quest => quest.isActive && !quest.isCompleted);
  };

  const value: GamificationContextType = {
    state,
    unlockBadge,
    completeChallenge,
    unlockTitle,
    equipTitle,
    unlockItem,
    equipItem,
    completeQuest,
    getLeaderboard,
    checkAchievements,
    getUnlockedBadges,
    getActiveChallenges,
    getAvailableQuests
  };

  return (
    <GamificationContext.Provider value={value}>
      {children}
    </GamificationContext.Provider>
  );
}

// Хук для использования контекста
export function useGamification() {
  const context = useContext(GamificationContext);
  if (context === undefined) {
    throw new Error('useGamification must be used within a GamificationProvider');
  }
  return context;
}
