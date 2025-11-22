import { lazy, Suspense, memo } from 'react';
import SimpleDashboard from '../components/SimpleDashboard';
import { motion } from 'framer-motion';

// Lazy load heavy components
const ProgressChart = lazy(() => import('../components/ProgressChart'));
const Character = lazy(() => import('../components/Character'));

const LoadingSpinner = () => (
  <div className="glass-effect p-6 rounded-2xl shadow-sm animate-pulse">
    <div className="h-8 bg-gray-200 rounded w-1/3 mb-4"></div>
    <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
    <div className="h-4 bg-gray-200 rounded w-2/3"></div>
  </div>
);

const HomePage = memo(function HomePage() {
  return (
    <div className="pb-20 space-y-6">
      <SimpleDashboard />
      
      <Suspense fallback={<LoadingSpinner />}>
        <ProgressChart />
      </Suspense>
      
      <Suspense fallback={<LoadingSpinner />}>
        <Character />
      </Suspense>
    </div>
  );
});

export default HomePage;

