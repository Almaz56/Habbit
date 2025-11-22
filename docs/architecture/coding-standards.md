# Code Patterns and Conventions

### React Patterns

- **Hooks**: Extensive use of React hooks (useState, useEffect, useReducer, useCallback, useMemo, useContext)
- **Context API**: Primary state management pattern
- **Lazy Loading**: React.lazy() for code splitting
- **Memoization**: React.memo, useMemo, useCallback for performance
- **Functional Components**: All components are functional (no class components)

### TypeScript Patterns

- **Strict Mode**: Enabled in tsconfig.json
- **Interfaces**: Used for type definitions (see `src/types/`)
- **Type Safety**: Generally good, but some `any` types in services
- **Module System**: ES modules (import/export)

### Styling Patterns

- **Tailwind CSS**: Utility-first approach
- **Custom Classes**: `glass-effect` class (likely defined in `index.css`)
- **Responsive Design**: Tailwind responsive utilities
- **Animations**: Framer Motion for complex animations, Tailwind for simple ones

### State Management Patterns

- **Centralized**: HabitContext is primary state store
- **Distributed**: Other contexts for specific features (Theme, Character, etc.)
- **Reducer Pattern**: HabitContext uses useReducer
- **Ref Communication**: Refs used to avoid circular dependencies between contexts

### Naming Conventions

- **Components**: PascalCase (e.g., `SimpleDashboard.tsx`)
- **Hooks**: camelCase with "use" prefix (e.g., `useHabits`)
- **Services**: camelCase classes (e.g., `AIService`)
- **Types**: PascalCase interfaces (e.g., `Habit`, `HabitRecord`)
- **Files**: Match export name (component files match component name)

