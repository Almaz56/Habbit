import { Theme, UserPreferences, Customization } from '../types/theme';

class ThemeService {
  private themes: Theme[] = [];
  private defaultPreferences: UserPreferences = {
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
  };
  private defaultCustomization: Customization = {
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
  };

  constructor() {
    this.initializeThemes();
    this.initializeDefaults();
  }

  // Инициализация тем
  private initializeThemes() {
    this.themes = [
      {
        id: 'light',
        name: 'Светлая',
        description: 'Классическая светлая тема',
        type: 'light',
        colors: {
          primary: '#3B82F6',
          secondary: '#8B5CF6',
          accent: '#F59E0B',
          background: '#FFFFFF',
          surface: '#F8FAFC',
          text: '#1F2937',
          textSecondary: '#6B7280',
          border: '#E5E7EB',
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
          small: '0 1px 3px rgba(0, 0, 0, 0.1)',
          medium: '0 4px 6px rgba(0, 0, 0, 0.1)',
          large: '0 10px 15px rgba(0, 0, 0, 0.1)'
        },
        borderRadius: {
          small: '4px',
          medium: '8px',
          large: '12px'
        },
        spacing: {
          xs: '4px',
          sm: '8px',
          md: '16px',
          lg: '24px',
          xl: '32px'
        },
        typography: {
          fontFamily: 'Inter, system-ui, sans-serif',
          fontSize: {
            xs: '12px',
            sm: '14px',
            base: '16px',
            lg: '18px',
            xl: '20px',
            '2xl': '24px',
            '3xl': '30px'
          },
          fontWeight: {
            normal: 400,
            medium: 500,
            semibold: 600,
            bold: 700
          }
        },
        animations: {
          duration: {
            fast: '150ms',
            normal: '300ms',
            slow: '500ms'
          },
          easing: {
            ease: 'ease',
            easeIn: 'ease-in',
            easeOut: 'ease-out',
            easeInOut: 'ease-in-out'
          }
        }
      },
      {
        id: 'dark',
        name: 'Темная',
        description: 'Современная темная тема',
        type: 'dark',
        colors: {
          primary: '#60A5FA',
          secondary: '#A78BFA',
          accent: '#FBBF24',
          background: '#0F172A',
          surface: '#1E293B',
          text: '#F1F5F9',
          textSecondary: '#94A3B8',
          border: '#334155',
          success: '#34D399',
          warning: '#FBBF24',
          error: '#F87171',
          info: '#60A5FA'
        },
        gradients: {
          background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)',
          card: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          button: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
        },
        shadows: {
          small: '0 1px 3px rgba(0, 0, 0, 0.3)',
          medium: '0 4px 6px rgba(0, 0, 0, 0.3)',
          large: '0 10px 15px rgba(0, 0, 0, 0.3)'
        },
        borderRadius: {
          small: '4px',
          medium: '8px',
          large: '12px'
        },
        spacing: {
          xs: '4px',
          sm: '8px',
          md: '16px',
          lg: '24px',
          xl: '32px'
        },
        typography: {
          fontFamily: 'Inter, system-ui, sans-serif',
          fontSize: {
            xs: '12px',
            sm: '14px',
            base: '16px',
            lg: '18px',
            xl: '20px',
            '2xl': '24px',
            '3xl': '30px'
          },
          fontWeight: {
            normal: 400,
            medium: 500,
            semibold: 600,
            bold: 700
          }
        },
        animations: {
          duration: {
            fast: '150ms',
            normal: '300ms',
            slow: '500ms'
          },
          easing: {
            ease: 'ease',
            easeIn: 'ease-in',
            easeOut: 'ease-out',
            easeInOut: 'ease-in-out'
          }
        }
      },
      {
        id: 'ocean',
        name: 'Океан',
        description: 'Морская тема с голубыми оттенками',
        type: 'ocean',
        colors: {
          primary: '#0EA5E9',
          secondary: '#06B6D4',
          accent: '#F59E0B',
          background: '#F0F9FF',
          surface: '#E0F2FE',
          text: '#0C4A6E',
          textSecondary: '#0369A1',
          border: '#BAE6FD',
          success: '#10B981',
          warning: '#F59E0B',
          error: '#EF4444',
          info: '#0EA5E9'
        },
        gradients: {
          background: 'linear-gradient(135deg, #0ea5e9 0%, #06b6d4 100%)',
          card: 'linear-gradient(135deg, #67e8f9 0%, #22d3ee 100%)',
          button: 'linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%)'
        },
        shadows: {
          small: '0 1px 3px rgba(14, 165, 233, 0.1)',
          medium: '0 4px 6px rgba(14, 165, 233, 0.1)',
          large: '0 10px 15px rgba(14, 165, 233, 0.1)'
        },
        borderRadius: {
          small: '6px',
          medium: '10px',
          large: '14px'
        },
        spacing: {
          xs: '4px',
          sm: '8px',
          md: '16px',
          lg: '24px',
          xl: '32px'
        },
        typography: {
          fontFamily: 'Inter, system-ui, sans-serif',
          fontSize: {
            xs: '12px',
            sm: '14px',
            base: '16px',
            lg: '18px',
            xl: '20px',
            '2xl': '24px',
            '3xl': '30px'
          },
          fontWeight: {
            normal: 400,
            medium: 500,
            semibold: 600,
            bold: 700
          }
        },
        animations: {
          duration: {
            fast: '150ms',
            normal: '300ms',
            slow: '500ms'
          },
          easing: {
            ease: 'ease',
            easeIn: 'ease-in',
            easeOut: 'ease-out',
            easeInOut: 'ease-in-out'
          }
        }
      },
      {
        id: 'sunset',
        name: 'Закат',
        description: 'Теплая тема с оранжевыми оттенками',
        type: 'sunset',
        colors: {
          primary: '#F97316',
          secondary: '#FB923C',
          accent: '#F59E0B',
          background: '#FFF7ED',
          surface: '#FFEDD5',
          text: '#9A3412',
          textSecondary: '#C2410C',
          border: '#FED7AA',
          success: '#10B981',
          warning: '#F59E0B',
          error: '#EF4444',
          info: '#F97316'
        },
        gradients: {
          background: 'linear-gradient(135deg, #f97316 0%, #fb923c 100%)',
          card: 'linear-gradient(135deg, #fed7aa 0%, #fdba74 100%)',
          button: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)'
        },
        shadows: {
          small: '0 1px 3px rgba(249, 115, 22, 0.1)',
          medium: '0 4px 6px rgba(249, 115, 22, 0.1)',
          large: '0 10px 15px rgba(249, 115, 22, 0.1)'
        },
        borderRadius: {
          small: '6px',
          medium: '10px',
          large: '14px'
        },
        spacing: {
          xs: '4px',
          sm: '8px',
          md: '16px',
          lg: '24px',
          xl: '32px'
        },
        typography: {
          fontFamily: 'Inter, system-ui, sans-serif',
          fontSize: {
            xs: '12px',
            sm: '14px',
            base: '16px',
            lg: '18px',
            xl: '20px',
            '2xl': '24px',
            '3xl': '30px'
          },
          fontWeight: {
            normal: 400,
            medium: 500,
            semibold: 600,
            bold: 700
          }
        },
        animations: {
          duration: {
            fast: '150ms',
            normal: '300ms',
            slow: '500ms'
          },
          easing: {
            ease: 'ease',
            easeIn: 'ease-in',
            easeOut: 'ease-out',
            easeInOut: 'ease-in-out'
          }
        }
      }
    ];
  }

  // Инициализация настроек по умолчанию
  private initializeDefaults() {
    this.defaultPreferences = {
      theme: 'light',
      language: 'ru',
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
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
        analytics: true,
        crashReports: true,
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
    };

    this.defaultCustomization = {
      avatar: {
        type: 'emoji',
        value: '🎯',
        background: '#3B82F6'
      },
      layout: {
        sidebar: 'expanded',
        density: 'comfortable',
        orientation: 'portrait'
      },
      widgets: {
        dashboard: ['stats', 'calendar', 'progress'],
        sidebar: ['habits', 'achievements'],
        footer: ['version', 'support']
      },
      shortcuts: {
        'add-habit': 'Ctrl+N',
        'toggle-theme': 'Ctrl+T',
        'open-settings': 'Ctrl+,'
      }
    };
  }

  // Получение всех тем
  getThemes(): Theme[] {
    return this.themes;
  }

  // Получение темы по ID
  getThemeById(id: string): Theme | undefined {
    return this.themes.find(theme => theme.id === id);
  }

  // Применение темы к DOM
  applyTheme(theme: Theme): void {
    const startTime = performance.now();
    const root = document.documentElement;
    const body = document.body;
    
    // Удаляем все классы тем
    body.className = body.className.replace(/theme-\w+/g, '').trim();
    
    // Добавляем класс текущей темы
    body.classList.add(`theme-${theme.id}`);
    
    // Для dark темы также добавляем dark класс для Tailwind
    if (theme.type === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    
    // Применяем CSS переменные для кастомных тем
    if (theme.id === 'ocean' || theme.id === 'sunset') {
      Object.entries(theme.colors).forEach(([key, value]) => {
        root.style.setProperty(`--color-${key}`, value);
      });
    } else {
      // Очищаем кастомные переменные для стандартных тем
      ['primary', 'secondary', 'accent', 'background', 'surface', 'text', 'textSecondary', 'border'].forEach(key => {
        root.style.removeProperty(`--color-${key}`);
      });
    }
    
    // Performance check
    const endTime = performance.now();
    const duration = endTime - startTime;
    if (duration > 50) {
      console.warn(`Theme switch took ${duration.toFixed(2)}ms (target: <50ms)`);
    }
  }

  // Получение настроек по умолчанию
  getDefaultPreferences(): UserPreferences {
    return { ...this.defaultPreferences };
  }

  // Получение кастомизации по умолчанию
  getDefaultCustomization(): Customization {
    return { ...this.defaultCustomization };
  }

  // Создание кастомной темы
  createCustomTheme(baseTheme: Theme, customizations: Partial<Theme>): Theme {
    return {
      ...baseTheme,
      ...customizations,
      id: `custom-${Date.now()}`,
      name: customizations.name || `${baseTheme.name} (Кастомная)`
    };
  }

  // Экспорт настроек
  exportSettings(preferences: UserPreferences, customization: Customization): string {
    return JSON.stringify({
      preferences,
      customization,
      version: '1.0.0',
      exportedAt: new Date().toISOString()
    }, null, 2);
  }

  // Импорт настроек
  importSettings(settingsJson: string): { preferences: UserPreferences; customization: Customization } {
    try {
      const data = JSON.parse(settingsJson);
      return {
        preferences: { ...this.defaultPreferences, ...data.preferences },
        customization: { ...this.defaultCustomization, ...data.customization }
      };
    } catch (error) {
      throw new Error('Неверный формат настроек');
    }
  }
}

export default ThemeService;
