# Component Architecture for Enhancements

### New Components Required

Based on front-end-spec.md, the following new components need to be created:

#### 1. BadgeDisplay Component

**Responsibility:** Display unlocked badges with visual indicators and progress for locked badges

**Integration Points:**
- GamificationContext for badge data
- HabitContext for habit completion triggers
- GamificationHub component for display

**Key Interfaces:**
- `BadgeDisplay({ badge, unlocked, progress, onUnlock })`
- Props: badge data, unlock status, progress percentage, unlock callback

**Dependencies:**
- **Existing Components:** Glass Card pattern (glass-effect class)
- **New Components:** None
- **Services:** gamificationService for badge calculations

**Technology Stack:** React + TypeScript, Tailwind CSS, Framer Motion (for unlock animation)

**File Location:** `src/components/BadgeDisplay.tsx`

---

#### 2. StreakIndicator Component

**Responsibility:** Visual display of habit completion streaks with fire icon and milestone highlighting

**Integration Points:**
- HabitContext for streak data (currentStreak, longestStreak)
- HabitCard component for inline display
- GamificationHub for dedicated streak view

**Key Interfaces:**
- `StreakIndicator({ habitId, currentStreak, longestStreak, variant })`
- Props: habit ID, current streak, longest streak, display variant (inline/standalone)

**Dependencies:**
- **Existing Components:** HabitCard, SimpleHabitList
- **New Components:** None
- **Services:** HabitContext already provides streak data

**Technology Stack:** React + TypeScript, Tailwind CSS, Lucide React (Flame icon)

**File Location:** `src/components/StreakIndicator.tsx`

---

#### 3. Chart Components

**Responsibility:** Data visualization for analytics and insights (line charts, bar charts, heat maps)

**Integration Points:**
- AIContext for insights data
- SimpleDashboard for analytics display
- AIInsights component for detailed charts

**Key Interfaces:**
- `LineChart({ data, xKey, yKey, title })`
- `BarChart({ data, categories, title })`
- `HeatMap({ data, dateRange, title })`

**Dependencies:**
- **Existing Components:** AIInsights, SimpleDashboard
- **New Components:** None
- **Services:** aiService for data analysis, analyticsService for data preparation

**Technology Stack:** React + TypeScript, Recharts or Chart.js (to be decided), Tailwind CSS

**File Location:** `src/components/charts/` (new directory)

---

#### 4. Enhanced Modal/Dialog System

**Responsibility:** Improved modal system with bottom sheet support for mobile

**Integration Points:**
- AddHabitModal (enhance existing)
- Badge unlock celebrations
- Settings and configuration modals

**Key Interfaces:**
- `Modal({ isOpen, onClose, children, variant, title })`
- Variants: standard, fullScreen, bottomSheet

**Dependencies:**
- **Existing Components:** AddHabitModal (to be enhanced)
- **New Components:** None
- **Services:** None

**Technology Stack:** React + TypeScript, Tailwind CSS, Framer Motion (for animations)

**File Location:** `src/components/Modal.tsx` (new), enhance `src/components/AddHabitModal.tsx`

---

#### 5. Toast/Notification System Enhancement

**Responsibility:** Improved notification system with stacking, auto-dismiss, and celebration variants

**Integration Points:**
- HabitContext for completion notifications
- GamificationContext for badge unlock notifications
- CharacterContext for level-up notifications

**Key Interfaces:**
- `Toast({ message, type, duration, onClose })`
- Types: success, info, warning, error, celebration

**Dependencies:**
- **Existing Components:** Notification (to be enhanced)
- **New Components:** None
- **Services:** None

**Technology Stack:** React + TypeScript, Tailwind CSS, Framer Motion (for slide animations)

**File Location:** Enhance `src/components/Notification.tsx`

---

### Enhanced Existing Components

#### 1. SimpleDashboard Enhancement

**Current State:** Basic dashboard with statistics

**Enhancements:**
- Add weekly calendar heat map
- Integrate Character component display
- Add quick insights card with link to AI Insights
- Display recent badge unlocks
- Show streak summaries

**Integration Points:**
- CharacterContext for character display
- GamificationContext for badges
- AIContext for insights preview
- HabitContext (already integrated)

**File Location:** `src/components/SimpleDashboard.tsx` (enhance existing)

---

#### 2. SimpleHabitList Enhancement

**Current State:** Basic habit list with completion buttons

**Enhancements:**
- Add StreakIndicator to each habit card
- Display badge indicators for unlocked badges
- Add progress bars for quantitative habits
- Improve mobile swipe gestures
- Add filter/search functionality

**Integration Points:**
- HabitContext (already integrated)
- GamificationContext for badge indicators
- New StreakIndicator component

**File Location:** `src/components/SimpleHabitList.tsx` (enhance existing)

---

#### 3. GamificationHub Enhancement

**Current State:** Basic structure exists, needs completion

**Enhancements:**
- Complete badge display with BadgeDisplay component
- Add functional quest progress tracking
- Implement streak visualization
- Add badge filtering and search

**Integration Points:**
- GamificationContext (enhance existing)
- New BadgeDisplay component
- HabitContext for habit data

**File Location:** `src/components/GamificationHub.tsx` (enhance existing)

---

#### 4. Character Component Enhancement

**Current State:** Basic character display

**Enhancements:**
- Implement evolution animation on level up
- Add emotion states (happy, encouraging, concerned)
- Display evolution history timeline
- Show XP progress bar
- Add character reactions to progress

**Integration Points:**
- CharacterContext (enhance existing)
- HabitContext for progress data
- GamificationContext for XP data

**File Location:** `src/components/Character.tsx` (enhance existing)

---

#### 5. AIInsights Enhancement

**Current State:** Basic structure, needs data visualization

**Enhancements:**
- Add interactive charts (LineChart, BarChart, HeatMap)
- Implement pattern analysis visualization
- Add risk prediction display
- Create recommendation cards with actions

**Integration Points:**
- AIContext (enhance existing)
- New Chart components
- HabitContext for habit data

**File Location:** `src/components/AIInsights.tsx` (enhance existing)

---

### Component Interaction Diagram

```mermaid
graph TD
    A[SimpleDashboard] --> B[HabitContext]
    A --> C[CharacterContext]
    A --> D[GamificationContext]
    A --> E[AIContext]
    
    F[SimpleHabitList] --> B
    F --> G[StreakIndicator]
    F --> H[BadgeDisplay]
    
    I[GamificationHub] --> D
    I --> H
    I --> G
    
    J[Character] --> C
    J --> B
    J --> D
    
    K[AIInsights] --> E
    K --> L[ChartComponents]
    K --> B
    
    M[SmartReminders] --> N[ReminderContext]
    M --> E
    
    O[CoachingHub] --> P[CoachingContext]
    
    B --> Q[localStorage]
    C --> Q
    D --> Q
    E --> Q
    N --> Q
    P --> Q
```

---

