# Habbit UI/UX Specification

## Introduction

This document defines the user experience goals, information architecture, user flows, and visual design specifications for Habbit's user interface. It serves as the foundation for visual design and frontend development, ensuring a cohesive and user-centered experience.

### Overall UX Goals & Principles

#### Target User Personas
- **Consistency Seeker (Primary):** Busy professionals who want a calm, guided way to build daily routines with clear progress feedback.
- **Gamification Achiever:** Motivation-driven users who respond strongly to badges, streaks, XP, and character evolution.
- **Mindful Explorer:** Users focused on personal growth who engage with coaching content, insights, and psychological techniques.

#### Usability Goals
- New users can create their first habit and log it within 3 minutes (rapid onboarding).
- Returning users can check progress and log habits in under 30 seconds (efficiency).
- Gamification rewards (badges, XP, streaks) provide immediate feedback after completion (motivation).
- Insights, reminders, and coaching content surface at the right time/context (relevance).
- Experience remains consistent across desktop, tablet, and mobile (device parity).

#### Design Principles
1. **Clarity over Clutter:** Every screen should highlight the primary action with minimal noise.
2. **Motivation through Feedback:** Actions must produce instant, celebratory feedback (animations, toasts, character reactions).
3. **Progressive Discovery:** Expose advanced analytics, coaching, and settings only when the user is ready.
4. **Consistency & Familiarity:** Reuse established patterns (glass cards, gradients, motion) to reduce cognitive load.
5. **Accessible Motivation:** Ensure gamification, insights, and coaching are perceivable and usable by all users (WCAG AA).

**Rationale & Assumptions**
- Personas are derived from the PRD emphasis on gamification, AI insights, and coaching features.
- Usability goals align with PRD success criteria (faster onboarding, cohesive journey, improved mobile).
- Design principles extend existing visual language (glassmorphism, Tailwind palette, Framer Motion) while focusing on motivation.
- Assumes core audience is individual habit trackers rather than enterprise teams; adjust if target changes.

---

**ELICITATION REQUIRED — Overall UX Goals & Principles**

Please review the proposed personas, usability goals, and design principles. Select an option to proceed:

1. **Proceed to next section** (Information Architecture)
2. **Expand or Contract for Audience** — Adjust detail level for a specific stakeholder group
3. **Explain Reasoning (CoT Step-by-Step)** — Walk through how each persona/goal/principle was derived
4. **Critique and Refine** — Provide feedback to tighten or revise this section
5. **Analyze Logical Flow and Dependencies** — Ensure personas → goals → principles align logically
6. **Assess Alignment with Overall Goals** — Check fit with PRD objectives
7. **Identify Potential Risks and Unforeseen Issues** — Surface concerns with current framing
8. **Challenge from Critical Perspective** — Stress-test assumptions behind personas/goals
9. **Agile Team Perspective Shift** — Review from PO/Dev/QA/UX viewpoints

Select **1-9** or share free-form feedback:

### Change Log

| Date | Version | Description | Author |
| ---- | ------- | ----------- | ------ |
| 2025-01-27 | 0.1 | Document initiated, awaiting UX goals input | UX Expert |

---

## Information Architecture (IA)

### Site Map / Screen Inventory

```mermaid
graph TD
    A[App Shell / Home] --> B[Dashboard]
    A --> C[Habits]
    A --> D[Gamification]
    A --> E[Character]
    A --> F[AI Insights]
    A --> G[Smart Reminders]
    A --> H[Coaching Hub]
    A --> I[Theme Settings]
    A --> J[Notifications]
    A --> K[Account / Settings]

    B --> B1[Today's Overview]
    B --> B2[Analytics & Trends]
    B --> B3[Weekly Heat Map]

    C --> C1[Habit List]
    C --> C2[Add / Edit Habit]
    C --> C3[Habit Detail & History]

    D --> D1[Badges]
    D --> D2[Streaks]
    D --> D3[Quests & Challenges]

    E --> E1[Character Status]
    E --> E2[Evolution History]

    F --> F1[Pattern Insights]
    F --> F2[Risk Predictions]
    F --> F3[Recommendations]

    G --> G1[Reminder List]
    G --> G2[Reminder Editor]

    H --> H1[Articles & Guides]
    H --> H2[Breathing Exercises]
    H --> H3[Meditations]
    H --> H4[Goal Frameworks]

    I --> I1[Theme Selector]
    I --> I2[Customization Options]

    J --> J1[Toast History]
    J --> J2[Notification Preferences]

    K --> K1[Profile]
    K --> K2[Integrations (Telegram)]
    K --> K3[Data & Privacy]
```

### Navigation Structure

**Primary Navigation:** Persistent sidebar (desktop) / bottom tab bar (mobile) featuring Dashboard, Habits, Gamification, Insights, Coaching, Reminders, and Settings. Dashboard is the default landing and quick return point.

**Secondary Navigation:** Contextual tabs within sections (e.g., Gamification: Badges / Streaks / Quests; Coaching: Articles / Exercises / Goals; Habit Detail: Overview / History / Reminders). Keeps primary nav focused while exposing depth when needed.

**Breadcrumb Strategy:** Lightweight breadcrumbs on deeper screens (e.g., Habits > Habit Name > History, Dashboard > Analytics > Weekly Trends). On mobile, breadcrumbs are replaced with back buttons + contextual headers to conserve space.

**Rationale & Assumptions**
- Mirrors PRD sequencing: foundation (Dashboard/Habits) → motivation (Gamification/Character) → intelligence (Insights/Analytics) → guidance (Coaching/Reminders) → customization (Themes/Settings).
- Keeps motivational elements accessible to reinforce habit completion.
- Supports PRD goal of improved mobile UX with tab bar + contextual navigation.

---

**ELICITATION REQUIRED — Information Architecture**

Please review the sitemap and navigation structure. Choose an option:

1. **Proceed to next section** (User Flows)
2. **Expand or Contract for Audience**
3. **Explain Reasoning (CoT Step-by-Step)**
4. **Critique and Refine** — Suggest structural changes
5. **Analyze Logical Flow and Dependencies**
6. **Assess Alignment with Overall Goals**
7. **Identify Potential Risks and Unforeseen Issues**
8. **Challenge from Critical Perspective**
9. **Agile Team Perspective Shift**

Select **1-9** or share feedback:

---

## User Flows

### Flow 1: Complete Daily Habit with Gamification Feedback

**User Goal:** Log a daily habit completion and immediately see rewards (XP, streak update, badge progress).

**Entry Points:** Dashboard quick action, Habit card, Reminder notification.

**Success Criteria:** Habit marked complete, confirmation shown, XP/streak update visible, potential badge notification displayed.

```mermaid
graph TD
    A[Entry] --> B{Where user is?}
    B -->|Dashboard| C[Tap \"Complete\" on habit card]
    B -->|Habit List| D[Open habit card > tap \"Complete\"]
    B -->|Reminder| E[Tap notification CTA > app opens habit detail]

    C --> F[HabitContext toggleHabitRecord]
    D --> F
    E --> D

    F --> G[Update state: records, XP, streak]
    G --> H[Gamification check: badges, quests]
    H --> I{Badge unlocked?}
    I -->|Yes| J[Show celebration modal + toast]
    I -->|No| K[Show completion toast only]
    G --> L[UI refresh: progress bars, streak display]
    L --> M[Character reacts visually]
    M --> N[User returns to dashboard or logs another habit]
```

**Edge Cases & Error Handling:**
- Habit already completed today → show tooltip “Already logged today” and disable button.
- localStorage write fails → retry with exponential backoff, show non-blocking warning toast.
- Badge modal dismissed accidentally → accessible via Gamification > Badges > “Recent unlocks”.
- Offline mode → completions cached and synced when online (local only, but note for future).

**Notes:**\nCharacter reactions pull from the same XP/streak update to avoid duplicate calculations. Keep toasts concise; allow stacking but auto-dismiss after 4 seconds.

---

### Flow 2: Review Insights and Update Reminder Time

**User Goal:** Understand habit performance trends and adjust reminder timing to improve consistency.

**Entry Points:** Dashboard insights card, AI Insights section, Reminder settings.

**Success Criteria:** User views insights, identifies suboptimal time, updates reminder, confirmation shown.

```mermaid
graph TD
    A[Dashboard Insights teaser] --> B[Tap \"View insights\"]
    B --> C[AI Insights screen]
    C --> D{Which insight?}
    D -->|Pattern| E[See completion time chart]
    D -->|Risk| F[See low-consistency habits]
    E --> G[Tap \"Optimize reminders\"]
    F --> G

    G --> H[Smart Reminders screen pre-filtered]
    H --> I[Select habit]
    I --> J[View suggested optimal time]
    J --> K[Tap \"Apply suggestion\" or adjust manually]
    K --> L[Save reminder]
    L --> M[Confirmation toast + schedule update]
```

**Edge Cases & Error Handling:**
- No data available → show placeholder explaining need for more completions.
- Notification permission denied → surface CTA to enable notifications in settings.
- User overrides suggestion → UI indicates manual choice vs AI recommendation.
- Reminder scheduling fails → show error toast with retry option.

**Notes:**\nEnsure transitions between Insights and Reminders maintain context (habit name, suggested time). Communicate why a time is suggested (“You usually complete this habit at 7:30 PM”).

---

### Flow 3: Explore Coaching Content and Start Breathing Exercise

**User Goal:** Access coaching materials and perform a guided breathing exercise to reinforce habit momentum.

**Entry Points:** Coaching hub card on Dashboard, Coaching navigation item.

**Success Criteria:** User finds relevant content, launches exercise, completes or exits intentionally.

```mermaid
graph TD
    A[Dashboard Coaching card] --> B[Tap \"Explore\"]
    B --> C[Coaching Hub screen]
    C --> D{Choose category}
    D -->|Articles| E[Filter/search content]
    D -->|Exercises| F[See breathing, meditation, affirmations]
    F --> G[Select \"Breathing 4-7-8\"]
    G --> H[Exercise intro with instructions]
    H --> I[Tap \"Start session\"]
    I --> J[Guided animation & timer]
    J --> K{User completes?}
    K -->|Yes| L[Completion summary + encouragement]
    K -->|No| M[Allow pause/exit with state saved]
```

**Edge Cases & Error Handling:**
- User receives reminder mid-exercise → show subtle notification, allow resume.
- Exercise timer interrupted (app backgrounded) → resume where left off or offer restart.
- Accessibility needs (reduced motion) → provide text-only guidance option.

**Notes:**\nKeep coaching hub navigation simple with cards for each category. For exercises, provide clear "What to expect" before starting. Logging exercise completion could feed into streaks if desired (future consideration).

---

## Wireframes & Mockups

### Primary Design Files

**Design Tool:** No external design files currently. Visual design will be implemented directly in code using Tailwind CSS and existing component patterns. Design decisions are documented in this spec and can be referenced during development.

**Design Reference:** Existing components in `src/components/` serve as design reference. New components should follow established patterns:
- Glass-effect styling (backdrop blur, transparency)
- Tailwind color palette (primary, success, warning)
- Framer Motion animations (fade-in, slide-up, bounce-gentle)
- Responsive grid layouts
- Card-based component design

**Future Consideration:** If detailed visual mockups are needed, consider creating them in Figma/Sketch and linking here. For now, component code serves as the source of truth.

### Key Screen Layouts

#### Screen 1: Enhanced Dashboard

**Purpose:** Primary landing screen showing today's progress, quick actions, and motivational elements (character, streaks, insights).

**Key Elements:**
- Header with app title and "Add Habit" button
- Today's statistics cards (completed today, completion rate, weekly total)
- Weekly calendar heat map showing activity pattern
- Character component with current level, XP progress, and emotion state
- Quick insights card (teaser with "View more" link)
- Recent badges/unlocks section (if any)
- Habit list preview (top 3-5 habits with quick complete buttons)

**Interaction Notes:**
- Tap habit card → mark complete with immediate feedback (toast, XP animation, streak update)
- Tap character → navigate to Character detail screen
- Tap insights card → navigate to AI Insights screen
- Tap "View all habits" → navigate to full Habit List
- Swipe left/right on mobile → navigate between dashboard sections (if implemented)

**Design File Reference:** N/A - reference `SimpleDashboard.tsx` and extend with new elements.

---

#### Screen 2: Habit List with Gamification

**Purpose:** Complete list of all habits with progress indicators, streaks, and quick actions.

**Key Elements:**
- Header with "Add Habit" button and filter/search (optional)
- Habit cards showing:
  - Habit icon and color
  - Title and description
  - Current streak indicator
  - Progress bar (if quantitative habit)
  - "Complete" button (disabled if already done today)
  - Badge indicators (small icons showing unlocked badges for this habit)
- Empty state when no habits exist
- Pull-to-refresh on mobile

**Interaction Notes:**
- Tap habit card → open Habit Detail screen
- Tap "Complete" → immediate feedback (toast, XP, streak, potential badge unlock)
- Long press on mobile → context menu (edit, delete, set reminder)
- Swipe left on mobile → quick complete action (optional)

**Design File Reference:** N/A - reference `SimpleHabitList.tsx` and `HabitCard.tsx`, enhance with streak/badge indicators.

---

#### Screen 3: Gamification Hub

**Purpose:** Central location for viewing achievements, badges, quests, and progress.

**Key Elements:**
- Tab navigation: Badges | Streaks | Quests | Leaderboard (if implemented)
- Badges tab:
  - Grid of badge cards (locked/unlocked states)
  - Unlocked badges: full color, animation on hover
  - Locked badges: grayscale with progress indicator
  - Badge detail modal showing unlock condition and date
- Streaks tab:
  - List of habits with current/longest streak
  - Visual streak indicators (fire icons, progress bars)
- Quests tab:
  - Active quests with progress bars
  - Completed quests archive
  - Quest detail with rewards

**Interaction Notes:**
- Tap badge → show detail modal with unlock info
- Tap quest → show quest detail and progress
- Filter badges by category/rarity
- Search badges by name

**Design File Reference:** N/A - reference `GamificationHub.tsx`, enhance with functional badge display and quest progress.

---

#### Screen 4: Character Evolution Screen

**Purpose:** View character status, level progression, and evolution history.

**Key Elements:**
- Large character visualization (current appearance based on level)
- Current level and XP progress bar
- Emotion indicator (happy/encouraging/concerned) with explanation
- Evolution history timeline (previous levels and unlock dates)
- Next level requirements (XP needed)
- Character reactions to recent progress

**Interaction Notes:**
- Tap character → play evolution animation (if level up available)
- Tap emotion indicator → show explanation of current emotion
- Swipe through evolution history (mobile)
- Tap "View achievements" → navigate to Gamification Hub

**Design File Reference:** N/A - reference `Character.tsx`, enhance with evolution visualization and emotion states.

---

#### Screen 5: AI Insights Screen

**Purpose:** Display personalized insights, patterns, risk predictions, and recommendations.

**Key Elements:**
- Tab navigation: Patterns | Risks | Recommendations
- Patterns tab:
  - Completion time chart (when user typically completes habits)
  - Day-of-week activity heat map
  - Completion rate trends (line chart)
- Risks tab:
  - List of habits at risk with risk score
  - Risk factors explanation
  - Prevention strategies
- Recommendations tab:
  - Personalized suggestions based on patterns
  - Actionable advice with "Apply" buttons
  - Link to related features (reminders, coaching)

**Interaction Notes:**
- Tap insight card → expand for details
- Tap "Optimize reminders" → navigate to Smart Reminders with pre-filled suggestion
- Tap chart → show detailed view or tooltip
- Refresh insights → recalculate analysis

**Design File Reference:** N/A - reference `AIInsights.tsx`, enhance with real data visualizations and interactive charts.

---

#### Screen 6: Smart Reminders Configuration

**Purpose:** Configure reminder times for habits with AI-suggested optimal times.

**Key Elements:**
- List of habits with current reminder status
- For each habit:
  - Toggle to enable/disable reminders
  - Current reminder time (if set)
  - AI-suggested optimal time (if data available)
  - "Apply suggestion" button
  - Manual time picker
- Notification permission status indicator
- Bulk actions (enable all, disable all)

**Interaction Notes:**
- Toggle reminder → enable/disable with confirmation
- Tap "Apply suggestion" → set reminder to AI-suggested time
- Tap time picker → open time selection modal
- Tap "Request notification permission" → browser permission prompt
- Save changes → confirmation toast

**Design File Reference:** N/A - reference `SmartReminders.tsx`, enhance with time picker and AI suggestions.

---

#### Screen 7: Coaching Hub

**Purpose:** Access educational content, exercises, and psychological techniques.

**Key Elements:**
- Category cards: Articles | Exercises | Goal Frameworks
- Articles section:
  - List of articles with preview cards
  - Search/filter functionality
  - Article detail view with reading time
- Exercises section:
  - Breathing exercises (4-7-8 technique)
  - Meditation guides
  - Affirmation generator
- Goal Frameworks section:
  - Interactive forms for SMART, WOOP, OKR, GROW
  - Template examples
  - Save/export goals

**Interaction Notes:**
- Tap article → open article detail view
- Tap exercise → show intro, then start guided session
- Tap framework → open interactive form
- Search content → filter results
- Bookmark content → save for later (if implemented)

**Design File Reference:** N/A - reference `CoachingHub.tsx`, enhance with functional content and exercises.

---

#### Screen 8: Theme Settings

**Purpose:** Select and preview themes, customize appearance.

**Key Elements:**
- Theme selector with 4 options:
  - Light theme (preview card)
  - Dark theme (preview card)
  - Ocean theme (preview card with blue/teal colors)
  - Sunset theme (preview card with orange/red colors)
- Live preview of selected theme
- Theme description and color palette preview
- "Apply theme" button
- Additional customization options (if implemented):
  - Font size adjustment
  - Reduced motion toggle
  - High contrast mode

**Interaction Notes:**
- Tap theme card → preview theme on current screen
- Tap "Apply" → switch theme with smooth transition
- Theme persists across sessions
- Preview updates immediately on selection

**Design File Reference:** N/A - reference `ThemeSettings.tsx`, enhance with Ocean and Sunset theme implementations.

---

**Rationale & Assumptions**
- Screen layouts build on existing component structure to maintain consistency.
- New elements (badges, streaks, charts) integrate with existing glass-effect design.
- Mobile-first approach ensures all screens work on small viewports.
- No external design files needed initially - code serves as design reference.
- Detailed mockups can be created in Figma later if needed for stakeholder review.

---

## Component Library / Design System

### Design System Approach

**Existing System:** Habbit uses Tailwind CSS with custom extensions as the design system foundation. The system is utility-first with custom component classes for common patterns.

**Strategy:** Extend existing design system rather than creating new one. All new components will:
- Use Tailwind utility classes for styling
- Follow existing color palette (primary, success, warning)
- Reuse custom classes (glass-effect, card-hover, btn-primary, btn-secondary)
- Maintain consistency with existing component patterns
- Support all 4 themes (Light, Dark, Ocean, Sunset)

**Component Architecture:** React functional components with TypeScript. Components are:
- Composable and reusable
- Properly typed with TypeScript interfaces
- Memoized where appropriate for performance
- Accessible by default (ARIA labels, keyboard navigation)

### Core Components

#### Component 1: Glass Card

**Purpose:** Primary container component for content sections (dashboard cards, habit cards, insight cards).

**Variants:**
- Default: Standard glass-effect with padding
- Compact: Reduced padding for dense layouts
- Interactive: Hover effects and click handlers
- Elevated: Additional shadow for emphasis

**States:**
- Default: Normal appearance
- Hover: Subtle lift and shadow increase
- Active: Slight scale down on click
- Loading: Skeleton placeholder
- Disabled: Reduced opacity, no interactions

**Usage Guidelines:**
- Use for all major content containers
- Apply consistent padding (p-4, p-6, p-8 based on content)
- Use rounded-xl or rounded-2xl for corners
- Add border border-gray-200 for definition
- Apply glass-effect class for backdrop blur

---

#### Component 2: Button

**Purpose:** Primary action buttons throughout the application.

**Variants:**
- Primary: Main actions (btn-primary class)
- Secondary: Secondary actions (btn-secondary class)
- Icon: Buttons with icons only
- Text: Text-only buttons for less prominent actions
- Floating: Floating action button (FAB) for mobile

**States:**
- Default: Normal appearance
- Hover: Color/shadow change
- Active: Pressed state
- Disabled: Reduced opacity, cursor not-allowed
- Loading: Spinner icon, disabled state

**Usage Guidelines:**
- Use primary for main CTAs (Add Habit, Complete, Save)
- Use secondary for cancel, back, or less important actions
- Maintain minimum touch target 44x44px on mobile
- Include focus states for keyboard navigation
- Use icons from Lucide React library

---

#### Component 3: Badge Display

**Purpose:** Display unlocked badges with visual indicators.

**Variants:**
- Unlocked: Full color, animated on unlock
- Locked: Grayscale with progress indicator
- Compact: Small badge icon for lists
- Detailed: Full badge card with description

**States:**
- Unlocked: Full color, hover effect
- Locked: Grayscale, progress bar visible
- Newly Unlocked: Celebration animation
- Hover: Scale up, show tooltip

**Usage Guidelines:**
- Show rarity through border color (common, rare, epic, legendary)
- Display unlock date for unlocked badges
- Show progress percentage for locked badges
- Use consistent sizing (48x48px default, 24x24px compact)
- Animate unlock with Framer Motion

---

#### Component 4: Streak Indicator

**Purpose:** Visual display of habit completion streaks.

**Variants:**
- Inline: Small indicator in habit cards
- Standalone: Dedicated streak display component
- Badge: Streak count as badge
- Progress: Streak progress bar

**States:**
- Active: Current streak ongoing (fire icon, animated)
- Broken: Streak recently broken (grayed out)
- Milestone: Reached streak milestone (highlighted)
- Empty: No streak yet (placeholder)

**Usage Guidelines:**
- Use fire icon (🔥) for active streaks
- Display current streak prominently
- Show longest streak separately
- Highlight milestone streaks (7, 30, 100 days)
- Use color coding: green (active), orange (at risk), gray (broken)

---

#### Component 5: Progress Bar

**Purpose:** Visual progress indicators for habits, XP, quests.

**Variants:**
- Linear: Horizontal progress bar
- Circular: Circular progress indicator
- Stepped: Multi-step progress (quests)
- Animated: Progress with animation

**States:**
- Empty: 0% progress
- In Progress: Partial completion
- Complete: 100% progress
- Animated: Smooth fill animation

**Usage Guidelines:**
- Use for habit completion, XP progress, quest completion
- Show percentage or fraction (e.g., "75%" or "3/4")
- Use color coding: success (green) for good progress, warning (orange) for at risk
- Animate progress updates smoothly
- Maintain minimum height 4px for visibility

---

#### Component 6: Chart Components

**Purpose:** Data visualization for analytics and insights.

**Variants:**
- Line Chart: Trend visualization (completion rates over time)
- Bar Chart: Comparison visualization (day-of-week activity)
- Heat Map: Calendar heat map (weekly activity pattern)
- Pie Chart: Distribution visualization (habit categories)

**States:**
- Loading: Skeleton placeholder
- Empty: No data message
- Error: Error state with retry
- Interactive: Hover tooltips, click interactions

**Usage Guidelines:**
- Use Recharts or Chart.js library (lightweight, React-friendly)
- Maintain consistent color palette
- Show tooltips on hover
- Responsive sizing for mobile
- Accessible: Include ARIA labels, keyboard navigation

---

#### Component 7: Modal / Dialog

**Purpose:** Overlay dialogs for confirmations, forms, details.

**Variants:**
- Standard: Centered modal with backdrop
- Full Screen: Mobile full-screen modal
- Bottom Sheet: Mobile bottom sheet pattern
- Toast: Non-blocking notification

**States:**
- Closed: Hidden
- Opening: Fade-in animation
- Open: Visible, interactive
- Closing: Fade-out animation

**Usage Guidelines:**
- Use for Add Habit, Edit Habit, Badge Details, Settings
- Include backdrop with blur
- Close on backdrop click or ESC key
- Trap focus within modal
- Smooth animations (Framer Motion)
- Mobile: Use bottom sheet pattern

---

#### Component 8: Notification / Toast

**Purpose:** Non-blocking user feedback messages.

**Variants:**
- Success: Green, checkmark icon
- Info: Blue, info icon
- Warning: Orange, warning icon
- Error: Red, error icon
- Celebration: Special animation for achievements

**States:**
- Appearing: Slide-in animation
- Visible: Displayed with auto-dismiss timer
- Dismissing: Slide-out animation
- Stacked: Multiple toasts stacked vertically

**Usage Guidelines:**
- Auto-dismiss after 4 seconds (configurable)
- Allow manual dismissal (X button)
- Stack multiple toasts (max 3 visible)
- Use for habit completion, badge unlocks, errors
- Keep messages concise (1-2 lines)
- Include relevant icon from Lucide React

---

#### Component 9: Character Display

**Purpose:** Visual representation of user's character/avatar.

**Variants:**
- Dashboard: Compact character display
- Detail: Full character screen with evolution
- Badge: Small character icon
- Animation: Evolution animation sequence

**States:**
- Default: Normal appearance
- Happy: Positive emotion (streaks active)
- Encouraging: Supportive emotion (good progress)
- Concerned: Warning emotion (streaks broken)
- Evolving: Level-up animation

**Usage Guidelines:**
- Display current level prominently
- Show XP progress bar
- Indicate emotion state visually
- Animate level-up with celebration
- Use consistent sizing (64x64px default, 128x128px detail)
- Support all theme color schemes

---

#### Component 10: Form Inputs

**Purpose:** Input fields for forms (Add Habit, Settings, etc.).

**Variants:**
- Text: Standard text input
- Number: Numeric input with stepper
- Select: Dropdown selection
- Time Picker: Time selection
- Color Picker: Color selection
- Icon Picker: Icon selection grid

**States:**
- Default: Normal state
- Focus: Focus ring, border highlight
- Error: Red border, error message
- Disabled: Grayed out, not interactive
- Valid: Green border indicator

**Usage Guidelines:**
- Include clear labels
- Show validation errors inline
- Use consistent spacing (mb-4 between fields)
- Support keyboard navigation
- Mobile-friendly (large touch targets)
- Accessible: Proper ARIA labels, error announcements

---

**Rationale & Assumptions**
- Components build on existing Tailwind + custom class foundation
- Reuse existing patterns (glass-effect, buttons) for consistency
- New components (badges, streaks, charts) integrate seamlessly
- All components support theming through Tailwind color system
- Accessibility built-in from the start (ARIA, keyboard nav)
- Performance optimized (memoization, lazy loading where needed)

---

## Branding & Style Guide

### Visual Identity

**Brand Guidelines:** No external brand guidelines exist. Habbit uses a modern, motivational design language focused on clarity, motivation, and user empowerment. The visual identity emphasizes:

- **Glassmorphism**: Translucent, blurred backgrounds creating depth
- **Gradient Backgrounds**: Subtle gradients (from-slate-50 to-slate-100) for visual interest
- **Vibrant Accents**: Colorful habit cards and achievement indicators
- **Smooth Animations**: Framer Motion for delightful micro-interactions
- **Clean Typography**: Inter font family for readability

**Brand Personality:**
- **Motivational**: Encouraging and supportive
- **Modern**: Contemporary design patterns
- **Approachable**: Friendly and non-intimidating
- **Empowering**: Helps users achieve their goals

### Color Palette

| Color Type | Hex Code | Usage |
|------------|----------|-------|
| **Primary** | #0ea5e9 (primary-500) | Main actions, links, primary CTAs |
| **Primary Light** | #38bdf8 (primary-400) | Hover states, secondary actions |
| **Primary Dark** | #0284c7 (primary-600) | Active states, pressed buttons |
| **Success** | #22c55e (success-500) | Completed habits, positive feedback, streaks |
| **Success Light** | #4ade80 (success-400) | Success hover states |
| **Warning** | #f59e0b (warning-500) | At-risk habits, cautions, important notices |
| **Warning Light** | #fbbf24 (warning-400) | Warning hover states |
| **Error** | #ef4444 (red-500, Tailwind default) | Errors, destructive actions, failed habits |
| **Neutral - Background** | #f8fafc (slate-50) | Main background, card backgrounds |
| **Neutral - Text** | #1e293b (slate-800) | Primary text, headings |
| **Neutral - Text Light** | #64748b (slate-500) | Secondary text, labels |
| **Neutral - Border** | #e2e8f0 (slate-200) | Borders, dividers |

**Theme-Specific Colors:**

**Light Theme:**
- Background: #f8fafc (slate-50) to #f1f5f9 (slate-100) gradient
- Cards: White with glass-effect
- Text: #1e293b (slate-800)

**Dark Theme:**
- Background: #0f172a (slate-900) to #1e293b (slate-800) gradient
- Cards: #1e293b (slate-800) with glass-effect
- Text: #f1f5f9 (slate-100)

**Ocean Theme:**
- Background: #e0f2fe (sky-100) to #bae6fd (sky-200) gradient
- Accent: #0ea5e9 (sky-500)
- Cards: White/light blue with glass-effect
- Text: #0c4a6e (sky-900)

**Sunset Theme:**
- Background: #fff7ed (orange-50) to #ffedd5 (orange-100) gradient
- Accent: #f97316 (orange-500)
- Cards: White/warm beige with glass-effect
- Text: #7c2d12 (orange-900)

### Typography

#### Font Families

- **Primary:** Inter, system-ui, sans-serif
- **Secondary:** system-ui (fallback)
- **Monospace:** Not currently used (can add 'Courier New', monospace if needed)

#### Type Scale

| Element | Size | Weight | Line Height | Usage |
|---------|------|--------|-------------|-------|
| **H1** | 2.25rem (36px) | 700 (bold) | 1.2 | Page titles, main headings |
| **H2** | 1.875rem (30px) | 600 (semibold) | 1.3 | Section headings |
| **H3** | 1.5rem (24px) | 600 (semibold) | 1.4 | Subsection headings |
| **Body** | 1rem (16px) | 400 (normal) | 1.5 | Body text, descriptions |
| **Small** | 0.875rem (14px) | 400 (normal) | 1.5 | Secondary text, captions |
| **Button** | 1rem (16px) | 500 (medium) | 1.5 | Button text |
| **Label** | 0.875rem (14px) | 500 (medium) | 1.5 | Form labels |

**Typography Guidelines:**
- Use H1 sparingly (once per page/screen)
- H2 for major sections, H3 for subsections
- Body text maintains 1.5 line height for readability
- Small text for metadata, timestamps, helper text
- Button text uses medium weight for emphasis

### Iconography

**Icon Library:** Lucide React (v0.263.1)

**Usage Guidelines:**
- **Size Consistency:** Use standard sizes (16px, 20px, 24px, 32px)
- **Color:** Inherit text color or use semantic colors (success, warning, primary)
- **Spacing:** Icons should have consistent spacing from text (4-8px)
- **Accessibility:** Always pair icons with text labels for screen readers
- **Common Icons:**
  - CheckCircle: Completed habits, success states
  - Calendar: Date-related actions, scheduling
  - TrendingUp: Progress, statistics
  - Award: Badges, achievements
  - Flame: Streaks, active progress
  - Target: Goals, objectives
  - Brain: AI insights, recommendations
  - Book: Coaching content, articles
  - Bell: Reminders, notifications
  - Settings: Configuration, preferences

**Icon Patterns:**
- **Action Icons:** 20px, placed before or after text
- **Status Icons:** 16px, inline with text
- **Feature Icons:** 24px, in cards and sections
- **Decorative Icons:** 32px+, for emphasis and visual interest

### Spacing & Layout

**Grid System:** 
- Uses Tailwind's default 12-column grid system
- Container max-width: 1280px (xl breakpoint)
- Container padding: 1rem (16px) on mobile, 2rem (32px) on desktop
- Grid gap: 1rem (16px) standard, 1.5rem (24px) for larger sections

**Spacing Scale:**
- **xs:** 0.25rem (4px) - Tight spacing, icon-text gaps
- **sm:** 0.5rem (8px) - Small gaps, compact layouts
- **md:** 1rem (16px) - Standard spacing, card padding
- **lg:** 1.5rem (24px) - Section spacing, larger gaps
- **xl:** 2rem (32px) - Major section spacing
- **2xl:** 3rem (48px) - Page-level spacing

**Layout Patterns:**
- **Cards:** Padding p-4 (16px) to p-6 (24px) based on content
- **Sections:** Margin-bottom mb-6 (24px) to mb-8 (32px)
- **Form Fields:** Margin-bottom mb-4 (16px) between fields
- **Button Groups:** Gap gap-2 (8px) or gap-4 (16px)
- **Grid Items:** Gap gap-4 (16px) to gap-6 (24px)

**Responsive Breakpoints:**
- **Mobile:** < 640px (sm) - Single column, stacked layout
- **Tablet:** 640px - 1024px (md-lg) - 2-column grid
- **Desktop:** > 1024px (xl) - 3-4 column grid, sidebar navigation

---

**Rationale & Assumptions**
- Color palette extends existing Tailwind configuration
- Typography uses Inter for modern, readable appearance
- Spacing follows 8px grid system for visual consistency
- Icons from Lucide React maintain visual consistency
- Theme colors are extensions of existing palette
- All colors meet WCAG AA contrast requirements (4.5:1 minimum)

---

## Accessibility Requirements

### Compliance Target

**Standard:** WCAG 2.1 Level AA

**Rationale:** Level AA provides a good balance between accessibility and implementation complexity. This ensures the application is usable by people with disabilities while remaining practical to implement. Level AAA would be ideal but may be too restrictive for some design choices (e.g., gamification visual elements).

**Scope:** All user-facing features must meet WCAG AA standards, including:
- Habit tracking and management
- Gamification elements (badges, streaks, character)
- AI insights and analytics
- Coaching content and exercises
- Theme customization
- All interactive elements

### Key Requirements

**Visual:**
- **Color contrast ratios:** 
  - Normal text: Minimum 4.5:1 contrast ratio
  - Large text (18pt+ or 14pt+ bold): Minimum 3:1 contrast ratio
  - UI components (buttons, form controls): Minimum 3:1 contrast ratio
  - All theme variants must meet these requirements
- **Focus indicators:** 
  - All interactive elements must have visible focus indicators
  - Focus ring: 2px solid outline in primary color (#0ea5e9)
  - Focus offset: 2px from element edge
  - Keyboard navigation must be possible for all features
- **Text sizing:** 
  - Text must be resizable up to 200% without loss of functionality
  - No fixed pixel sizes for text (use rem/em units)
  - Minimum font size: 14px (0.875rem) for body text
  - Support browser zoom up to 200%

**Interaction:**
- **Keyboard navigation:** 
  - All interactive elements must be keyboard accessible
  - Tab order must be logical and intuitive
  - Skip links for main content areas
  - Keyboard shortcuts for common actions (if implemented)
  - ESC key closes modals and overlays
  - Enter/Space activates buttons and links
- **Screen reader support:** 
  - All images must have alt text (decorative images use empty alt="")
  - Form inputs must have associated labels
  - ARIA labels for icon-only buttons
  - ARIA live regions for dynamic content updates (toasts, notifications)
  - Proper heading hierarchy (h1 → h2 → h3)
  - Landmark regions (main, navigation, complementary)
  - Role attributes for custom components (button, dialog, etc.)
- **Touch targets:** 
  - Minimum 44x44px touch target size on mobile
  - Adequate spacing between touch targets (minimum 8px)
  - No overlapping interactive elements
  - Large enough for users with motor impairments

**Content:**
- **Alternative text:** 
  - All informative images must have descriptive alt text
  - Decorative images use empty alt="" attribute
  - Icons paired with text labels (not icon-only where possible)
  - Charts and graphs have text descriptions or data tables
- **Heading structure:** 
  - Proper semantic HTML heading hierarchy
  - One H1 per page/screen
  - Headings used for structure, not styling
  - No skipped heading levels (h1 → h2, not h1 → h3)
- **Form labels:** 
  - All form inputs must have visible labels
  - Labels associated with inputs using htmlFor/id
  - Error messages clearly associated with inputs
  - Required fields clearly indicated
  - Help text available for complex inputs

**Additional Requirements:**
- **Reduced Motion:** 
  - Respect `prefers-reduced-motion` media query
  - Provide static alternatives for animations
  - Disable auto-playing animations when reduced motion preferred
- **Color Independence:** 
  - Don't rely solely on color to convey information
  - Use icons, text, or patterns in addition to color
  - Example: Streak status uses both color (green) and icon (🔥)
- **Error Prevention:** 
  - Confirmation dialogs for destructive actions (delete habit)
  - Clear error messages with recovery suggestions
  - Form validation before submission
  - Undo capability where possible

### Testing Strategy

**Automated Testing:**
- Use browser DevTools Accessibility panel
- Run axe DevTools or WAVE browser extension
- Check color contrast with WebAIM Contrast Checker
- Validate HTML with W3C Validator
- Test with Lighthouse accessibility audit

**Manual Testing:**
- **Keyboard Navigation:** Test entire app using only keyboard (Tab, Enter, Space, Arrow keys)
- **Screen Reader:** Test with NVDA (Windows) or VoiceOver (Mac/iOS)
- **Zoom Testing:** Test at 200% browser zoom
- **Color Blindness:** Test with color blindness simulators
- **Touch Targets:** Verify all interactive elements meet 44x44px minimum on mobile

**Testing Checklist:**
- [ ] All images have appropriate alt text
- [ ] All form inputs have labels
- [ ] All buttons have accessible names
- [ ] Color contrast meets WCAG AA standards
- [ ] Focus indicators visible on all interactive elements
- [ ] Keyboard navigation works for all features
- [ ] Screen reader announces content correctly
- [ ] Text resizes to 200% without breaking layout
- [ ] Touch targets meet minimum size requirements
- [ ] Reduced motion preference is respected
- [ ] Error messages are clear and actionable

**Ongoing Maintenance:**
- Accessibility review during code reviews
- Regular audits with automated tools
- User testing with assistive technologies
- Documentation of accessibility decisions

---

**Rationale & Assumptions**
- WCAG AA provides practical accessibility without excessive constraints
- Keyboard navigation is essential for users who cannot use mouse/touch
- Screen reader support ensures blind/low-vision users can use the app
- Color contrast requirements ensure text is readable for all users
- Touch target sizes accommodate users with motor impairments
- Testing strategy balances automated and manual testing for comprehensive coverage

---

## Responsiveness Strategy

### Breakpoints

| Breakpoint | Min Width | Max Width | Target Devices |
|------------|-----------|-----------|----------------|
| **Mobile** | 0px | 639px | Smartphones (portrait) |
| **Tablet** | 640px | 1023px | Tablets (portrait/landscape), large phones (landscape) |
| **Desktop** | 1024px | 1279px | Laptops, small desktops |
| **Wide** | 1280px | - | Large desktops, wide monitors |

**Tailwind Breakpoints:**
- `sm`: 640px and up
- `md`: 768px and up (not heavily used, prefer sm/lg)
- `lg`: 1024px and up
- `xl`: 1280px and up

**Usage Pattern:**
- Mobile-first approach: Base styles for mobile, then enhance for larger screens
- Use `sm:`, `lg:`, `xl:` prefixes for responsive styles
- Avoid `md:` breakpoint unless necessary (use sm or lg instead)

### Adaptation Patterns

**Layout Changes:**

**Mobile (< 640px):**
- Single column layout for all content
- Stacked cards (vertical arrangement)
- Full-width components
- Bottom navigation bar (tab bar) instead of sidebar
- Collapsible sections to save space
- Hamburger menu if navigation needed
- Cards use full width with minimal margins

**Tablet (640px - 1023px):**
- 2-column grid for dashboard statistics
- 2-column grid for habit list
- Sidebar navigation (collapsible)
- Cards in 2-column layout
- More spacing between elements
- Larger touch targets maintained

**Desktop (1024px+):**
- 3-4 column grid for dashboard
- 3-column grid for habit list
- Persistent sidebar navigation
- Cards in multi-column layout
- Maximum content width: 1280px (centered)
- Hover effects enabled
- More whitespace for breathing room

**Wide (1280px+):**
- Same as desktop but with more horizontal space
- Content remains centered with max-width
- Additional columns if beneficial (e.g., 4-column habit grid)
- Sidebar can be wider if needed

**Navigation Changes:**

**Mobile:**
- Bottom tab bar with 4-5 main sections
- Tab bar icons with labels
- Hamburger menu for secondary navigation (if needed)
- Back button in header for deeper navigation
- Swipe gestures for navigation (optional)

**Tablet:**
- Collapsible sidebar (can be toggled)
- Bottom tab bar as alternative
- Breadcrumbs for deeper navigation
- More navigation options visible

**Desktop:**
- Persistent left sidebar
- All main sections visible
- Breadcrumbs for context
- Keyboard shortcuts for power users

**Content Priority:**

**Mobile:**
- Primary actions most prominent
- Secondary information collapsed/expandable
- Essential information only
- Progressive disclosure for advanced features
- Quick actions accessible from bottom tab bar

**Tablet:**
- More content visible without scrolling
- Secondary information can be visible
- Balanced information density
- Quick actions in sidebar

**Desktop:**
- All information visible simultaneously
- No need for progressive disclosure
- Rich information displays
- Multiple panels visible

**Interaction Changes:**

**Mobile:**
- Touch-optimized (44x44px minimum targets)
- Swipe gestures for common actions
- Pull-to-refresh for lists
- Bottom sheet modals instead of centered
- Full-screen modals for forms
- Haptic feedback (if supported)

**Tablet:**
- Touch and mouse support
- Larger touch targets maintained
- Hover states for mouse users
- Gestures optional

**Desktop:**
- Mouse and keyboard primary
- Hover states for all interactive elements
- Keyboard shortcuts
- Right-click context menus (if implemented)
- Drag-and-drop (if implemented)

**Specific Component Adaptations:**

**Dashboard:**
- Mobile: Stacked statistics cards, single column
- Tablet: 2-column grid for statistics
- Desktop: 3-column grid, side-by-side layout

**Habit List:**
- Mobile: Full-width cards, stacked vertically
- Tablet: 2-column grid
- Desktop: 3-column grid

**Gamification Hub:**
- Mobile: Single column badge grid
- Tablet: 2-column badge grid
- Desktop: 3-4 column badge grid

**Charts/Analytics:**
- Mobile: Simplified charts, scrollable horizontally if needed
- Tablet: Standard charts, may need horizontal scroll
- Desktop: Full-width charts, no scrolling needed

**Modals:**
- Mobile: Full-screen or bottom sheet
- Tablet: Centered modal, max-width 600px
- Desktop: Centered modal, max-width 800px

---

**Rationale & Assumptions**
- Mobile-first approach ensures best experience on most common devices
- Breakpoints align with Tailwind defaults for consistency
- Touch targets maintained across all breakpoints for accessibility
- Progressive disclosure on mobile reduces cognitive load
- Desktop layout maximizes information density for power users
- Tablet serves as middle ground with flexible layout options

---

## Animation & Micro-interactions

### Motion Principles

**Core Principles:**
1. **Purposeful Motion:** Every animation serves a functional purpose (feedback, state change, navigation)
2. **Performance First:** Animations must maintain 60fps, no jank or stuttering
3. **Respect Preferences:** Honor `prefers-reduced-motion` for accessibility
4. **Delightful but Not Distracting:** Animations enhance UX without overwhelming
5. **Consistent Timing:** Use standard durations and easing functions throughout

**Animation Philosophy:**
- **Feedback:** Immediate visual response to user actions (<100ms)
- **Celebration:** Rewarding animations for achievements (badge unlocks, level ups)
- **Guidance:** Subtle animations that guide user attention
- **State Changes:** Smooth transitions between states (loading, error, success)
- **Navigation:** Clear transitions between screens/sections

**Performance Guidelines:**
- Use CSS transforms and opacity for animations (GPU-accelerated)
- Avoid animating layout properties (width, height, top, left)
- Use `will-change` sparingly and only when needed
- Test animations on lower-end devices
- Provide reduced motion alternatives

### Key Animations

**1. Fade In (fadeIn):** Duration: 0.5s, Easing: ease-in-out
- **Usage:** Page/section entrance, content appearing
- **Implementation:** Tailwind animation class, opacity 0 → 1
- **Example:** Dashboard cards fade in on load

**2. Slide Up (slideUp):** Duration: 0.3s, Easing: ease-out
- **Usage:** Modal/dialog entrance, toast notifications, bottom sheets
- **Implementation:** Tailwind animation class, translateY(10px) → translateY(0)
- **Example:** Add Habit modal slides up from bottom

**3. Gentle Bounce (bounceGentle):** Duration: 0.6s, Easing: ease-in-out
- **Usage:** Celebration animations, achievement unlocks, character reactions
- **Implementation:** Tailwind animation class, translateY(0) → translateY(-5px) → translateY(0)
- **Example:** Badge unlock celebration, character level-up

**4. Scale on Hover:** Duration: 0.2s, Easing: ease-out
- **Usage:** Interactive elements (buttons, cards, badges)
- **Implementation:** Framer Motion whileHover={{ scale: 1.02 }}
- **Example:** Habit cards scale slightly on hover

**5. Progress Fill:** Duration: 0.5s, Easing: ease-out
- **Usage:** Progress bars, XP bars, completion indicators
- **Implementation:** CSS transition on width/transform, Framer Motion for complex
- **Example:** XP progress bar fills smoothly when XP is added

**6. Badge Unlock Celebration:** Duration: 0.8s, Easing: spring (bouncy)
- **Usage:** Badge unlock modal, achievement notifications
- **Implementation:** Framer Motion with spring physics, scale + rotation
- **Example:** Badge appears with scale(0) → scale(1.2) → scale(1) with rotation

**7. Character Evolution:** Duration: 1.2s, Easing: ease-in-out
- **Usage:** Character level-up animation
- **Implementation:** Framer Motion sequence, fade + scale + glow effect
- **Example:** Character fades out, scales up, new form fades in

**8. Toast Slide In:** Duration: 0.3s, Easing: ease-out
- **Usage:** Notification toasts appearing
- **Implementation:** Framer Motion, slide from right + fade
- **Example:** Success toast slides in from right when habit completed

**9. Card Hover Lift:** Duration: 0.3s, Easing: ease-out
- **Usage:** Card hover effects
- **Implementation:** Framer Motion whileHover, translateY(-4px) + shadow increase
- **Example:** Habit cards lift slightly on hover with increased shadow

**10. Loading Skeleton Pulse:** Duration: 1.5s, Easing: ease-in-out, Infinite
- **Usage:** Loading states, skeleton screens
- **Implementation:** CSS animation, opacity 0.5 → 1 → 0.5
- **Example:** Dashboard skeleton pulses while data loads

**11. Streak Fire Animation:** Duration: 0.4s, Easing: ease-out, Infinite (subtle)
- **Usage:** Active streak indicators
- **Implementation:** Framer Motion, subtle scale pulse on fire icon
- **Example:** Fire icon pulses gently for active streaks

**12. Form Input Focus:** Duration: 0.2s, Easing: ease-out
- **Usage:** Form input focus states
- **Implementation:** CSS transition, border color + shadow
- **Example:** Input border changes color and gains shadow on focus

**Reduced Motion Support:**
- All animations respect `prefers-reduced-motion: reduce`
- When reduced motion preferred:
  - Remove or minimize animations
  - Use instant state changes instead of transitions
  - Keep essential feedback (color changes, text updates)
  - Disable auto-playing animations
  - Provide static alternatives for animated content

**Implementation Notes:**
- Use Framer Motion for complex animations (badge unlocks, character evolution)
- Use Tailwind animations for simple transitions (fade, slide)
- Use CSS transitions for basic hover states
- Test animations on various devices and connection speeds
- Provide loading states for async operations
- Ensure animations don't block user interactions

---

**Rationale & Assumptions**
- Animations enhance user experience by providing clear feedback
- Performance is critical - 60fps must be maintained
- Accessibility is prioritized - reduced motion support is essential
- Consistent timing creates cohesive feel across application
- Celebration animations motivate users (badge unlocks, level ups)
- Subtle animations guide attention without being distracting

---

## Performance Considerations

### Performance Targets

**Core Web Vitals:**
- **LCP (Largest Contentful Paint):** < 2.5 seconds
- **FID (First Input Delay):** < 100 milliseconds
- **CLS (Cumulative Layout Shift):** < 0.1
- **FCP (First Contentful Paint):** < 1.8 seconds
- **TTI (Time to Interactive):** < 3.8 seconds

**Additional Metrics:**
- **Bundle Size:** Initial bundle < 200KB (gzipped)
- **Animation Performance:** 60fps for all animations
- **Time to First Byte (TTFB):** < 600ms
- **Total Blocking Time (TBT):** < 200ms

**Rationale:** These targets ensure fast, responsive user experience across devices and network conditions. Meeting Core Web Vitals is important for SEO and user satisfaction.

### Optimization Strategies

**Code Splitting & Lazy Loading:**

**Current Implementation:**
- React.lazy() for route-based code splitting
- Components loaded on-demand (Dashboard, Habits, etc.)
- Reduces initial bundle size

**Enhancements:**
- Lazy load heavy components (charts, analytics)
- Dynamic imports for large libraries (chart libraries)
- Preload critical resources (fonts, main CSS)
- Prefetch next likely routes on hover/focus

**Example:**
```tsx
// Lazy load chart component
const AnalyticsChart = React.lazy(() => import('./AnalyticsChart'));

// Prefetch on hover
<Link to="/insights" onMouseEnter={() => import('./Insights')}>
```

**Asset Optimization:**

**Images:**
- Use WebP format with fallback to PNG/JPG
- Lazy load images below the fold
- Responsive images with srcset
- Optimize image sizes (compress, resize)
- Use SVG for icons (already using Lucide React)

**Fonts:**
- Use font-display: swap for Inter font
- Preload critical fonts
- Subset fonts if possible
- Use system fonts as fallback

**CSS:**
- Tailwind CSS purges unused styles (already configured)
- Critical CSS inlined for above-the-fold content
- Defer non-critical CSS

**JavaScript:**
- Tree-shaking enabled (Vite default)
- Minification in production
- Source maps for debugging (dev only)
- Code splitting by route and feature

**State Management Optimization:**

**Current Implementation:**
- React Context API for state management
- localStorage for persistence

**Optimizations:**
- Memoize expensive computations (useMemo)
- Memoize components to prevent unnecessary re-renders (React.memo)
- Split contexts to avoid unnecessary re-renders
- Debounce/throttle frequent updates (search, filters)
- Virtualize long lists (react-window or react-virtualized)

**Example:**
```tsx
// Memoize expensive calculations
const stats = useMemo(() => calculateStats(habits), [habits]);

// Memoize components
const HabitCard = React.memo(({ habit }) => { ... });
```

**Rendering Optimization:**

**React Best Practices:**
- Use key prop correctly for lists
- Avoid inline object/function creation in render
- Use React.memo for expensive components
- Implement shouldComponentUpdate logic where needed
- Batch state updates

**Virtual Scrolling:**
- Implement for long habit lists (100+ items)
- Use react-window or react-virtualized
- Reduces DOM nodes and improves scroll performance

**Data Fetching:**

**Current Implementation:**
- localStorage for data persistence
- No external API calls currently

**Future Considerations:**
- Implement request caching
- Use stale-while-revalidate pattern
- Debounce search/filter inputs
- Paginate large datasets
- Use service workers for offline support

**Animation Performance:**

**Best Practices:**
- Use CSS transforms and opacity (GPU-accelerated)
- Avoid animating layout properties (width, height, top, left)
- Use will-change sparingly
- Test on lower-end devices
- Provide reduced motion alternatives

**Example:**
```css
/* Good - GPU accelerated */
transform: translateY(-4px);
opacity: 0.9;

/* Bad - triggers layout */
top: -4px;
```

**Bundle Size Optimization:**

**Current Bundle:**
- React, ReactDOM, React Router
- Tailwind CSS (purged)
- Framer Motion
- date-fns
- Lucide React icons

**Strategies:**
- Tree-shaking (Vite default)
- Import only needed icons from Lucide
- Use date-fns tree-shaking (import specific functions)
- Consider lighter alternatives if bundle grows
- Monitor bundle size with build tools

**Caching Strategy:**

**Browser Caching:**
- Static assets (JS, CSS, images): Long-term cache with versioning
- HTML: Short cache with revalidation
- Service worker for offline support (PWA)

**localStorage:**
- Current implementation uses localStorage
- Implement storage quota checks
- Compress data if needed
- Clear old data periodically

**Network Optimization:**

**HTTP/2:**
- Enable HTTP/2 on server
- Use server push for critical resources (if applicable)

**Compression:**
- Gzip/Brotli compression for text assets
- Image compression (WebP, optimized formats)

**CDN:**
- Use CDN for static assets (if deploying)
- Edge caching for faster delivery

**Monitoring & Measurement:**

**Tools:**
- Lighthouse for performance audits
- Chrome DevTools Performance tab
- WebPageTest for detailed analysis
- Bundle analyzer (vite-bundle-visualizer)
- Real User Monitoring (RUM) if available

**Metrics to Track:**
- Core Web Vitals in production
- Bundle size over time
- Time to interactive
- Animation frame rate
- Memory usage
- localStorage usage

**Performance Budget:**

**Initial Load:**
- HTML: < 50KB
- CSS: < 50KB (gzipped)
- JavaScript: < 200KB (gzipped)
- Images: < 500KB total (above fold)

**Per Route:**
- Additional JS: < 50KB per route
- Additional CSS: < 10KB per route

**Ongoing:**
- Monitor bundle size increases
- Set alerts for performance regressions
- Regular performance audits

---

**Rationale & Assumptions**
- Performance directly impacts user experience and retention
- Core Web Vitals are important for SEO and user satisfaction
- Code splitting reduces initial load time
- Lazy loading improves perceived performance
- Memoization prevents unnecessary re-renders
- Asset optimization reduces transfer time
- Monitoring ensures performance doesn't degrade over time

---

## Next Steps

### Document Completion Status

**Completed Sections:**
- ✅ Overall UX Goals & Principles
- ✅ Information Architecture (IA)
- ✅ User Flows
- ✅ Wireframes & Mockups
- ✅ Component Library / Design System
- ✅ Branding & Style Guide
- ✅ Accessibility Requirements
- ✅ Responsiveness Strategy
- ✅ Animation & Micro-interactions
- ✅ Performance Considerations

**Document Status:** Complete and ready for validation.

### Validation & Approval

**Next Actions:**
1. **Product Owner (PO) Review:** Validate alignment with PRD and business goals
2. **Architect Review:** Verify technical feasibility and alignment with architecture
3. **Stakeholder Review:** Get feedback from product stakeholders
4. **Design Review:** If design team exists, review visual specifications
5. **Development Team Review:** Ensure specifications are implementable

**Validation Checklist:**
- [ ] All sections align with PRD requirements
- [ ] Technical specifications are feasible
- [ ] Accessibility requirements are achievable
- [ ] Performance targets are realistic
- [ ] Component specifications are clear and actionable
- [ ] User flows match expected user journeys
- [ ] Responsive design covers all target devices

### Integration with Other Documents

**Related Documents:**
- **PRD (`docs/prd.md`):** Product requirements that this spec implements
- **Architecture (`docs/brownfield-architecture.md`):** Technical architecture reference
- **Implementation Gap Analysis (`IMPLEMENTATION-GAP-ANALYSIS.md`):** Feature gaps addressed

**Document Dependencies:**
- This spec depends on PRD for feature requirements
- Architecture document provides technical constraints
- Gap analysis informed enhancement priorities

### Implementation Readiness

**Ready for Development:**
- Component specifications are detailed enough for implementation
- User flows provide clear interaction patterns
- Design system provides consistent styling guidelines
- Performance targets guide optimization efforts
- Accessibility requirements ensure inclusive design

**Development Phases:**
1. **Phase 1:** Core component library (Glass Card, Button, Badge, Streak, Progress Bar)
2. **Phase 2:** Enhanced screens (Dashboard, Habit List, Gamification Hub)
3. **Phase 3:** Advanced features (Charts, AI Insights, Coaching Hub)
4. **Phase 4:** Polish and optimization (Animations, Performance, Accessibility)

**Implementation Notes:**
- Start with foundational components (Glass Card, Button)
- Build screens incrementally, testing as you go
- Ensure accessibility from the start (don't retrofit)
- Monitor performance metrics during development
- Test on real devices, not just emulators

### Future Enhancements

**Potential Additions (Post-MVP):**
- Detailed Figma/Sketch mockups for stakeholder review
- Component Storybook documentation
- Design tokens export (for design tools)
- Animation library documentation
- Accessibility testing reports
- Performance benchmarking results

**Iteration Opportunities:**
- User testing feedback may require spec updates
- New features may require additional components
- Design system may evolve based on usage patterns
- Performance optimizations may reveal new patterns

### Maintenance

**Keeping Spec Current:**
- Update spec when new components are added
- Document design decisions and rationale
- Track changes in changelog
- Review and update quarterly or per major release
- Ensure spec stays aligned with implementation

**Version Control:**
- Track spec changes in git
- Tag spec versions with product releases
- Maintain backward compatibility notes
- Document breaking changes clearly

---

**Rationale & Assumptions**
- Complete spec enables efficient development
- Validation ensures alignment with goals
- Phased implementation reduces risk
- Maintenance keeps spec useful over time
- Future enhancements can be added incrementally

---

**ELICITATION REQUIRED — Next Steps**

Please review the next steps and document completion status. Choose an option:

1. **Complete Document** — Mark spec as complete and proceed to validation
2. **Expand or Contract for Audience**
3. **Explain Reasoning (CoT Step-by-Step)**
4. **Critique and Refine** — Suggest improvements
5. **Analyze Logical Flow and Dependencies**
6. **Assess Alignment with Overall Goals**
7. **Identify Potential Risks and Unforeseen Issues**
8. **Challenge from Critical Perspective**
9. **Agile Team Perspective Shift**

Select **1-9** or share feedback:

---

## Change Log

| Date | Version | Description | Author |
| ---- | ------- | ----------- | ------ |
| 2025-01-27 | 0.1 | Document initiated, UX goals section | UX Expert |
| 2025-01-27 | 0.2 | Added Information Architecture and User Flows | UX Expert |
| 2025-01-27 | 0.3 | Added Wireframes & Mockups section | UX Expert |
| 2025-01-27 | 0.4 | Added Component Library / Design System | UX Expert |
| 2025-01-27 | 0.5 | Added Branding & Style Guide | UX Expert |
| 2025-01-27 | 0.6 | Added Accessibility Requirements | UX Expert |
| 2025-01-27 | 0.7 | Added Responsiveness Strategy | UX Expert |
| 2025-01-27 | 0.8 | Added Animation & Micro-interactions | UX Expert |
| 2025-01-27 | 0.9 | Added Performance Considerations | UX Expert |
| 2025-01-27 | 1.0 | Added Next Steps, document complete | UX Expert |

---

**Document Status:** ✅ Complete

**Ready for:** Validation, PO review, Development handoff

---

