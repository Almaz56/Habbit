import { HabitProvider, useHabits } from './context/HabitContext';
import Header from './components/Header';
import SimpleDashboard from './components/SimpleDashboard';
import SimpleHabitList from './components/SimpleHabitList';
import AddHabitModal from './components/AddHabitModal';
import { NotificationContainer } from './components/Notification';
import { useState } from 'react';

function AppContent() {
  const [showAddModal, setShowAddModal] = useState(false);
  const { state, removeNotification } = useHabits();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <Header onAddHabit={() => setShowAddModal(true)} />
      
      <main className="container mx-auto px-4 py-8">
        <SimpleDashboard />
        <SimpleHabitList onAddHabit={() => setShowAddModal(true)} />
      </main>

      {showAddModal && (
        <AddHabitModal onClose={() => setShowAddModal(false)} />
      )}

      <NotificationContainer
        notifications={state.notifications}
        onClose={removeNotification}
      />
    </div>
  );
}

function App() {
  return (
    <HabitProvider>
      <AppContent />
    </HabitProvider>
  );
}

export default App;
