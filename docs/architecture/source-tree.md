# Source Tree and Module Organization

### Project Structure (Actual)

```text
Habbit/
├── src/
│   ├── App.tsx                    # Main app component (PRODUCTION)
│   ├── App-*.tsx                  # Multiple unused variants (TECHNICAL DEBT)
│   ├── main.tsx                   # Entry point
│   ├── index.css                  # Global styles
│   ├── components/                # UI components
│   │   ├── SimpleDashboard.tsx    # Main dashboard (simplified version)
│   │   ├── SimpleHabitList.tsx    # Habit list (simplified version)
│   │   ├── Dashboard.tsx          # Alternative dashboard (unused?)
│   │   ├── HabitList.tsx          # Alternative list (unused?)
│   │   ├── OptimizedDashboard.tsx # Optimized version (unused?)
│   │   ├── OptimizedHabitList.tsx # Optimized version (unused?)
│   │   ├── AddHabitModal.tsx      # Modal for adding habits
│   │   ├── HabitCard.tsx          # Individual habit card
│   │   ├── ProgressChart.tsx      # Progress visualization (lazy loaded)
│   │   ├── Character.tsx          # Character component (lazy loaded)
│   │   ├── GamificationHub.tsx    # Gamification features (lazy loaded)
│   │   ├── SmartReminders.tsx     # Smart reminders (lazy loaded)
│   │   ├── CoachingHub.tsx        # Coaching features (lazy loaded)
│   │   ├── AIInsights.tsx         # AI insights (lazy loaded)
│   │   ├── Header.tsx             # App header
│   │   ├── Notification.tsx       # Notification system
│   │   ├── ThemeSettings.tsx      # Theme configuration
│   │   ├── TelegramSettings.tsx   # Telegram integration UI
│   │   └── BreathingExercise.tsx  # Mindfulness exercise
│   ├── context/                   # React Context providers
│   │   ├── HabitContext.tsx       # PRIMARY: Habits, records, stats
│   │   ├── AIContext.tsx          # AI service integration
│   │   ├── CharacterContext.tsx   # Character/avatar system
│   │   ├── GamificationContext.tsx # Gamification state
│   │   ├── ReminderContext.tsx    # Reminder management
│   │   ├── CoachingContext.tsx    # Coaching features
│   │   ├── TelegramContext.tsx    # Telegram integration
│   │   └── ThemeContext.tsx       # Theme management
│   ├── services/                  # Business logic services
│   │   ├── aiService.ts           # AI analysis (LOCAL ONLY - no real API)
│   │   ├── analyticsService.ts    # Analytics tracking
│   │   ├── coachingService.ts     # Coaching logic
│   │   ├── gamificationService.ts # Gamification logic
│   │   ├── psychologyService.ts   # Psychology techniques
│   │   ├── reminderService.ts     # Reminder scheduling
│   │   ├── telegramService.ts     # Telegram Bot API integration
│   │   └── themeService.ts        # Theme management
│   ├── types/                      # TypeScript type definitions
│   │   ├── habit.ts               # Core habit types
│   │   ├── analytics.ts           # Analytics types
│   │   ├── character.ts           # Character types
│   │   ├── coaching.ts            # Coaching types
│   │   ├── gamification.ts        # Gamification types
│   │   ├── psychology.ts          # Psychology types
│   │   ├── reminders.ts          # Reminder types
│   │   └── theme.ts               # Theme types
│   ├── config/                     # Configuration files
│   │   ├── aiConfig.ts            # AI API config (HARDCODED KEY - SECURITY ISSUE)
│   │   └── telegramConfig.ts      # Telegram Bot config
│   └── hooks/                      # Custom React hooks
│       └── usePerformanceOptimization.ts # Performance optimization
├── public/                         # Static assets
│   ├── manifest.json              # PWA manifest
│   └── vite.svg                   # Logo
├── dist/                           # Build output (gitignored)
├── docs/                           # Documentation (BMAD workflow)
├── .bmad-core/                     # BMAD framework files (not app code)
├── web-bundles/                    # BMAD agent bundles (not app code)
├── node_modules/                    # Dependencies
├── package.json                    # Dependencies and scripts
├── vite.config.ts                 # Vite configuration
├── tailwind.config.js             # Tailwind configuration
├── tsconfig.json                   # TypeScript configuration
├── postcss.config.js               # PostCSS configuration
├── capacitor.config.ts             # Capacitor (PWA) configuration
├── webhook-server.js               # Telegram webhook server (Node.js)
├── setup-telegram-bot.js           # Telegram bot setup script
└── *.html                          # Test/debug HTML files (manual testing)
```

### Key Modules and Their Purpose

- **HabitContext** (`src/context/HabitContext.tsx`): 
  - PRIMARY state management for entire application
  - Manages habits, records, stats, notifications
  - Handles localStorage persistence with debouncing
  - Uses useReducer pattern for state updates
  - CRITICAL: Contains logic to prevent overwriting newer data with older localStorage data

- **App Component** (`src/App.tsx`):
  - Wraps application in multiple context providers (nested)
  - Implements lazy loading for heavy components (AIInsights, Character, etc.)
  - Uses React.memo and useCallback for performance optimization
  - Conditional StrictMode (only in development)

- **AI Service** (`src/services/aiService.ts`):
  - **IMPORTANT**: Works LOCALLY ONLY - no actual API calls despite config
  - Analyzes patterns, strengths, weaknesses from local data
  - Generates recommendations based on habit completion patterns
  - Predicts risks using local algorithms
  - Config file exists with API key but service doesn't use it

- **Telegram Service** (`src/services/telegramService.ts`):
  - Full Telegram Bot API integration
  - Requires webhook server (`webhook-server.js`) to be running
  - Supports notifications, reminders, daily/weekly reports
  - Needs bot token configuration

- **Component Naming Pattern**:
  - "Simple" prefix = simplified, production-ready versions
  - Non-prefixed = alternative implementations (may be unused)
  - "Optimized" prefix = performance-optimized versions (may be unused)

