import { lazy, Suspense, memo } from 'react';
import { motion } from 'framer-motion';

// Lazy load heavy components
const GamificationHub = lazy(() => import('../components/GamificationHub'));
const SmartReminders = lazy(() => import('../components/SmartReminders'));
const CoachingHub = lazy(() => import('../components/CoachingHub'));
const AIInsights = lazy(() => import('../components/AIInsights'));

const LoadingSpinner = () => (
  <div className="glass-effect p-6 rounded-2xl shadow-sm animate-pulse">
    <div className="h-8 bg-gray-200 rounded w-1/3 mb-4"></div>
    <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
    <div className="h-4 bg-gray-200 rounded w-2/3"></div>
  </div>
);

const AchievementsPage = memo(function AchievementsPage() {
  return (
    <div className="pb-20 space-y-6">
      <Suspense fallback={<LoadingSpinner />}>
        <GamificationHub />
      </Suspense>
      
      <Suspense fallback={<LoadingSpinner />}>
        <SmartReminders />
      </Suspense>
      
      <Suspense fallback={<LoadingSpinner />}>
        <CoachingHub />
      </Suspense>
      
      <Suspense fallback={<LoadingSpinner />}>
        <AIInsights />
      </Suspense>
    </div>
  );
});

export default AchievementsPage;

