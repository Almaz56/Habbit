// Типы для системы тем и персонализации

export interface Theme {
  id: string;
  name: string;
  description: string;
  type: 'light' | 'dark' | 'ocean' | 'sunset' | 'auto';
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    surface: string;
    text: string;
    textSecondary: string;
    border: string;
    success: string;
    warning: string;
    error: string;
    info: string;
  };
  gradients: {
    background: string;
    card: string;
    button: string;
  };
  shadows: {
    small: string;
    medium: string;
    large: string;
  };
  borderRadius: {
    small: string;
    medium: string;
    large: string;
  };
  spacing: {
    xs: string;
    sm: string;
    md: string;
    lg: string;
    xl: string;
  };
  typography: {
    fontFamily: string;
    fontSize: {
      xs: string;
      sm: string;
      base: string;
      lg: string;
      xl: string;
      '2xl': string;
      '3xl': string;
    };
    fontWeight: {
      normal: number;
      medium: number;
      semibold: number;
      bold: number;
    };
  };
  animations: {
    duration: {
      fast: string;
      normal: string;
      slow: string;
    };
    easing: {
      ease: string;
      easeIn: string;
      easeOut: string;
      easeInOut: string;
    };
  };
}

export interface UserPreferences {
  theme: string;
  language: string;
  timezone: string;
  dateFormat: string;
  timeFormat: '12h' | '24h';
  notifications: {
    enabled: boolean;
    sound: boolean;
    vibration: boolean;
    email: boolean;
    push: boolean;
  };
  privacy: {
    analytics: boolean;
    crashReports: boolean;
    personalizedAds: boolean;
  };
  accessibility: {
    reducedMotion: boolean;
    highContrast: boolean;
    fontSize: 'small' | 'medium' | 'large';
    screenReader: boolean;
  };
  habits: {
    defaultFrequency: 'daily' | 'weekly' | 'monthly';
    defaultTarget: number;
    reminderTime: string;
    weekStartsOn: 0 | 1; // 0 = Sunday, 1 = Monday
  };
  display: {
    compactMode: boolean;
    showAnimations: boolean;
    showProgressBars: boolean;
    showStreakCounters: boolean;
  };
}

export interface Customization {
  avatar: {
    type: 'emoji' | 'image' | 'initials';
    value: string;
    background: string;
  };
  layout: {
    sidebar: 'collapsed' | 'expanded';
    density: 'compact' | 'comfortable' | 'spacious';
    orientation: 'portrait' | 'landscape';
  };
  widgets: {
    dashboard: string[];
    sidebar: string[];
    footer: string[];
  };
  shortcuts: {
    [key: string]: string;
  };
}

export interface ThemeState {
  currentTheme: Theme;
  availableThemes: Theme[];
  userPreferences: UserPreferences;
  customization: Customization;
  isLoading: boolean;
  error: string | null;
}

export interface ThemeContextType {
  state: ThemeState;
  setTheme: (themeId: string) => void;
  updatePreferences: (preferences: Partial<UserPreferences>) => void;
  updateCustomization: (customization: Partial<Customization>) => void;
  resetToDefaults: () => void;
  exportSettings: () => string;
  importSettings: (settings: string) => void;
}
