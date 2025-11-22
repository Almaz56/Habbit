import { HabitProvider, useHabits } from './context/HabitContext';
import { ThemeProvider } from './context/ThemeContext';
import { CharacterProvider } from './context/CharacterContext';
import { GamificationProvider } from './context/GamificationContext';
import { ReminderProvider } from './context/ReminderContext';
import { CoachingProvider } from './context/CoachingContext';
import { AIProvider } from './context/AIContext';
import { TelegramProvider } from './context/TelegramContext';
import Header from './components/Header';
import OptimizedDashboard from './components/OptimizedDashboard';
import OptimizedHabitList from './components/OptimizedHabitList';
import AddHabitModal from './components/AddHabitModal';
import AIInsights from './components/AIInsights';
import Character from './components/Character';
import SmartReminders from './components/SmartReminders';
import CoachingHub from './components/CoachingHub';
import GamificationHub from './components/GamificationHub';
import ThemeSettings from './components/ThemeSettings';
import TelegramSettings from './components/TelegramSettings';
import { NotificationContainer } from './components/Notification';
import { useState } from 'react';

function AppContent() {
  const [showAddModal, setShowAddModal] = useState(false);
  const { state, removeNotification } = useHabits();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <Header onAddHabit={() => setShowAddModal(true)} />
      
      <main className="container mx-auto px-4 py-8">
        <OptimizedDashboard />
        <Character />
        <GamificationHub />
        <SmartReminders />
        <CoachingHub />
        <AIInsights />
        <OptimizedHabitList onAddHabit={() => setShowAddModal(true)} />
      </main>

      {showAddModal && (
        <AddHabitModal onClose={() => setShowAddModal(false)} />
      )}

      <NotificationContainer
        notifications={state.notifications}
        onClose={removeNotification}
      />
      
      <ThemeSettings />
      <TelegramSettings />
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <TelegramProvider>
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
      </TelegramProvider>
    </ThemeProvider>
  );
}

export default App;
