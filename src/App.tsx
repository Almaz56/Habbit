import { HabitProvider, useHabits } from './context/HabitContext';
import { AIProvider } from './context/AIContext';
import { CharacterProvider } from './context/CharacterContext';
import { ReminderProvider } from './context/ReminderContext';
import { CoachingProvider } from './context/CoachingContext';
import { GamificationProvider } from './context/GamificationContext';
import { ThemeProvider } from './context/ThemeContext';
import Header from './components/Header';
import BottomNavigation, { NavigationPage } from './components/BottomNavigation';
import AddHabitModal from './components/AddHabitModal';
import ThemeSettings from './components/ThemeSettings';
import { NotificationContainer } from './components/Notification';
import OfflineIndicator from './components/OfflineIndicator';
import HomePage from './pages/HomePage';
import HabitsPage from './pages/HabitsPage';
import AchievementsPage from './pages/AchievementsPage';
import UserProfile from './components/UserProfile';
import { useState, memo, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const AppContent = memo(function AppContent() {
  const [showAddModal, setShowAddModal] = useState(false);
  const [currentPage, setCurrentPage] = useState<NavigationPage>('home');
  const { state, removeNotification } = useHabits();

  const handleAddHabit = useCallback(() => setShowAddModal(true), []);
  const handleCloseModal = useCallback(() => setShowAddModal(false), []);
  const handleNavigate = useCallback((page: NavigationPage) => setCurrentPage(page), []);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage key="home" />;
      case 'habits':
        return <HabitsPage key="habits" onAddHabit={handleAddHabit} />;
      case 'achievements':
        return <AchievementsPage key="achievements" />;
      case 'profile':
        return <UserProfile key="profile" />;
      default:
        return <HomePage key="home" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <Header onAddHabit={handleAddHabit} />
      
      <main className="container mx-auto px-4 py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      <BottomNavigation currentPage={currentPage} onNavigate={handleNavigate} />

      <AnimatePresence>
        {showAddModal && (
          <AddHabitModal key="add-habit-modal" onClose={handleCloseModal} />
        )}
      </AnimatePresence>

      <NotificationContainer
        notifications={state.notifications}
        onClose={removeNotification}
      />
      
      <ThemeSettings />
      <OfflineIndicator />
    </div>
  );
});

function App() {
  return (
    <ThemeProvider>
      <HabitProvider>
        <CharacterProvider>
          <GamificationProvider>
            <ReminderProvider>
              <CoachingProvider>
                <AIProvider>
                  <AppContent />
                </AIProvider>
              </CoachingProvider>
            </ReminderProvider>
          </GamificationProvider>
        </CharacterProvider>
      </HabitProvider>
    </ThemeProvider>
  );
}

export default App;
