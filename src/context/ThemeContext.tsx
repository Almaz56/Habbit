import React, { createContext, useContext, useReducer, useEffect, useRef } from 'react';
import { ThemeState, ThemeContextType, UserPreferences, Customization } from '../types/theme';
import ThemeService from '../services/themeService';

// Начальное состояние
const initialState: ThemeState = {
  currentTheme: {
    id: 'light',
    name: 'Светлая',
    description: 'Классическая светлая тема',
    type: 'light' as const,
    colors: {
      primary: '#3B82F6',
      secondary: '#64748B',
      accent: '#8B5CF6',
      background: '#FFFFFF',
      surface: '#F8FAFC',
      text: '#1E293B',
      textSecondary: '#64748B',
      border: '#E2E8F0',
      success: '#10B981',
      warning: '#F59E0B',
      error: '#EF4444',
      info: '#3B82F6'
    },
    gradients: {
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      card: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      button: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
    },
    shadows: {
      small: '0 1px 3px rgba(0, 0, 0, 0.12)',
      medium: '0 4px 6px rgba(0, 0, 0, 0.1)',
      large: '0 10px 15px rgba(0, 0, 0, 0.1)'
    },
    typography: {
      fontFamily: 'Inter, sans-serif',
      fontSize: {
        xs: '0.75rem',
        sm: '0.875rem',
        base: '1rem',
        lg: '1.125rem',
        xl: '1.25rem',
        '2xl': '1.5rem',
        '3xl': '1.875rem'
      },
      fontWeight: {
        normal: 400,
        medium: 500,
        semibold: 600,
        bold: 700
      }
    },
    spacing: {
      xs: '0.25rem',
      sm: '0.5rem',
      md: '1rem',
      lg: '1.5rem',
      xl: '2rem'
    },
    borderRadius: {
      small: '0.25rem',
      medium: '0.5rem',
      large: '0.75rem'
    },
    animations: {
      duration: {
        fast: '0.15s',
        normal: '0.3s',
        slow: '0.5s'
      },
      easing: {
        ease: 'ease',
        easeIn: 'ease-in',
        easeOut: 'ease-out',
        easeInOut: 'ease-in-out'
      }
    }
  },
  availableThemes: [],
  userPreferences: {
    language: 'ru',
    theme: 'light',
    timezone: 'Europe/Moscow',
    dateFormat: 'DD.MM.YYYY',
    timeFormat: '24h',
    notifications: {
      enabled: true,
      sound: true,
      vibration: true,
      email: false,
      push: true
    },
    privacy: {
      analytics: false,
      crashReports: false,
      personalizedAds: false
    },
    accessibility: {
      reducedMotion: false,
      highContrast: false,
      fontSize: 'medium',
      screenReader: false
    },
    habits: {
      defaultFrequency: 'daily',
      defaultTarget: 1,
      reminderTime: '09:00',
      weekStartsOn: 1
    },
    display: {
      compactMode: false,
      showAnimations: true,
      showProgressBars: true,
      showStreakCounters: true
    }
  },
  customization: {
    avatar: {
      type: 'emoji',
      value: '😊',
      background: '#3B82F6'
    },
    layout: {
      sidebar: 'expanded',
      density: 'comfortable',
      orientation: 'portrait'
    },
    widgets: {
      dashboard: [],
      sidebar: [],
      footer: []
    },
    shortcuts: {}
  },
  isLoading: false,
  error: null
};

// Типы действий
type ThemeAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'SET_THEMES'; payload: any[] }
  | { type: 'SET_CURRENT_THEME'; payload: any }
  | { type: 'SET_PREFERENCES'; payload: UserPreferences }
  | { type: 'SET_CUSTOMIZATION'; payload: Customization }
  | { type: 'UPDATE_PREFERENCES'; payload: Partial<UserPreferences> }
  | { type: 'UPDATE_CUSTOMIZATION'; payload: Partial<Customization> }
  | { type: 'RESET_TO_DEFAULTS' };

// Редьюсер
function themeReducer(state: ThemeState, action: ThemeAction): ThemeState {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    
    case 'SET_THEMES':
      return { ...state, availableThemes: action.payload };
    
    case 'SET_CURRENT_THEME':
      return { ...state, currentTheme: action.payload };
    
    case 'SET_PREFERENCES':
      return { ...state, userPreferences: action.payload };
    
    case 'SET_CUSTOMIZATION':
      return { ...state, customization: action.payload };
    
    case 'UPDATE_PREFERENCES':
      return {
        ...state,
        userPreferences: { ...state.userPreferences, ...action.payload }
      };
    
    case 'UPDATE_CUSTOMIZATION':
      return {
        ...state,
        customization: { ...state.customization, ...action.payload }
      };
    
    case 'RESET_TO_DEFAULTS':
      return {
        ...state,
        userPreferences: themeService.getDefaultPreferences(),
        customization: themeService.getDefaultCustomization()
      };
    
    default:
      return state;
  }
}

// Создание контекста
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// Создание экземпляра сервиса
const themeService = new ThemeService();

// Провайдер
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(themeReducer, initialState);

  // Загрузка данных при инициализации
  useEffect(() => {
    loadThemeData();
  }, []);

  // Применение темы при изменении (оптимизировано - только при изменении ID темы)
  const currentThemeIdRef = useRef<string | null>(null);
  
  useEffect(() => {
    if (state.currentTheme.id && state.currentTheme.id !== currentThemeIdRef.current) {
      currentThemeIdRef.current = state.currentTheme.id;
      themeService.applyTheme(state.currentTheme);
    }
  }, [state.currentTheme.id]);

  const loadThemeData = async () => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      
      // Загружаем доступные темы
      const themes = themeService.getThemes();
      dispatch({ type: 'SET_THEMES', payload: themes });
      
      // Story 1.5: Load saved theme (check both 'theme' and 'currentTheme' for backward compatibility)
      const savedPreferences = localStorage.getItem('userPreferences');
      const savedCustomization = localStorage.getItem('userCustomization');
      const savedTheme = localStorage.getItem('theme') || localStorage.getItem('currentTheme');
      
      const preferences = savedPreferences 
        ? JSON.parse(savedPreferences) 
        : themeService.getDefaultPreferences();
      
      const customization = savedCustomization 
        ? JSON.parse(savedCustomization) 
        : themeService.getDefaultCustomization();
      
      // Story 1.5: Fix theme loading from localStorage
      const currentTheme = savedTheme 
        ? themeService.getThemeById(savedTheme) || themes[0]
        : themes[0];
      
      dispatch({ type: 'SET_PREFERENCES', payload: preferences });
      dispatch({ type: 'SET_CUSTOMIZATION', payload: customization });
      dispatch({ type: 'SET_CURRENT_THEME', payload: currentTheme });
      
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Ошибка загрузки тем' });
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  // Story 1.5: Enhanced theme switching with localStorage persistence
  const setTheme = (themeId: string) => {
    const theme = themeService.getThemeById(themeId);
    if (theme) {
      dispatch({ type: 'SET_CURRENT_THEME', payload: theme });
      // Save theme ID as string (not JSON)
      localStorage.setItem('theme', themeId);
      localStorage.setItem('currentTheme', themeId);
    }
  };

  const updatePreferences = (preferences: Partial<UserPreferences>) => {
    dispatch({ type: 'UPDATE_PREFERENCES', payload: preferences });
    
    // Сохраняем в localStorage
    const updatedPreferences = { ...state.userPreferences, ...preferences };
    localStorage.setItem('userPreferences', JSON.stringify(updatedPreferences));
  };

  const updateCustomization = (customization: Partial<Customization>) => {
    dispatch({ type: 'UPDATE_CUSTOMIZATION', payload: customization });
    
    // Сохраняем в localStorage
    const updatedCustomization = { ...state.customization, ...customization };
    localStorage.setItem('userCustomization', JSON.stringify(updatedCustomization));
  };

  const resetToDefaults = () => {
    dispatch({ type: 'RESET_TO_DEFAULTS' });
    
    // Очищаем localStorage
    localStorage.removeItem('userPreferences');
    localStorage.removeItem('userCustomization');
    localStorage.removeItem('currentTheme');
  };

  const exportSettings = (): string => {
    return themeService.exportSettings(state.userPreferences, state.customization);
  };

  const importSettings = (settings: string) => {
    try {
      const { preferences, customization } = themeService.importSettings(settings);
      dispatch({ type: 'SET_PREFERENCES', payload: preferences });
      dispatch({ type: 'SET_CUSTOMIZATION', payload: customization });
      
      // Сохраняем в localStorage
      localStorage.setItem('userPreferences', JSON.stringify(preferences));
      localStorage.setItem('userCustomization', JSON.stringify(customization));
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Ошибка импорта настроек' });
    }
  };

  const value: ThemeContextType = {
    state,
    setTheme,
    updatePreferences,
    updateCustomization,
    resetToDefaults,
    exportSettings,
    importSettings
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

// Хук для использования контекста
export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
