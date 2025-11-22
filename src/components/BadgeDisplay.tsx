import React, { memo } from 'react';
import { motion } from 'framer-motion';
import { Badge } from '../types/gamification';

interface BadgeDisplayProps {
  badge: Badge;
  unlocked: boolean;
  progress?: number;
}

const rarityColors = {
  common: 'bg-gray-100 border-gray-300 text-gray-800',
  rare: 'bg-blue-100 border-blue-300 text-blue-800',
  epic: 'bg-purple-100 border-purple-300 text-purple-800',
  legendary: 'bg-yellow-100 border-yellow-400 text-yellow-900',
};

const rarityGlow = {
  common: '',
  rare: 'shadow-blue-200',
  epic: 'shadow-purple-200',
  legendary: 'shadow-yellow-300 shadow-lg',
};

const BadgeDisplay = memo(function BadgeDisplay({ 
  badge, 
  unlocked, 
  progress = badge.progress 
}: BadgeDisplayProps) {
  return (
    <motion.div
      className={`
        glass-effect rounded-xl border-2 p-4 
        ${unlocked ? rarityColors[badge.rarity] : 'bg-gray-50 border-gray-200 text-gray-500 opacity-60'}
        ${unlocked ? rarityGlow[badge.rarity] : ''}
        transition-all duration-300
        hover:scale-105
      `}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ scale: 1.05 }}
    >
      <div className="flex items-start space-x-3">
        <div className={`
          text-4xl flex-shrink-0
          ${unlocked ? '' : 'grayscale opacity-50'}
        `}>
          {badge.icon}
        </div>
        <div className="flex-1 min-w-0">
          <h4 className={`
            font-semibold text-lg
            ${unlocked ? '' : 'line-through'}
          `}>
            {badge.name}
          </h4>
          <p className="text-sm mt-1 opacity-90">
            {badge.description}
          </p>
          
          {!unlocked && progress !== undefined && (
            <div className="mt-2">
              <div className="flex items-center justify-between text-xs mb-1">
                <span>Прогресс</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <motion.div
                  className={`h-2 rounded-full ${
                    badge.rarity === 'common' ? 'bg-gray-400' :
                    badge.rarity === 'rare' ? 'bg-blue-400' :
                    badge.rarity === 'epic' ? 'bg-purple-400' :
                    'bg-yellow-400'
                  }`}
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </div>
          )}
          
          {unlocked && (
            <div className="mt-2 flex items-center space-x-2 text-xs">
              <span className="font-medium">+{badge.xpReward} XP</span>
              {badge.unlockedAt && (
                <span className="opacity-70">
                  {new Date(badge.unlockedAt).toLocaleDateString('ru-RU')}
                </span>
              )}
            </div>
          )}
        </div>
        
        {unlocked && (
          <motion.div
            className="text-yellow-500"
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, 10, -10, 0]
            }}
            transition={{ 
              duration: 2,
              repeat: Infinity,
              repeatDelay: 3
            }}
          >
            ⭐
          </motion.div>
        )}
      </div>
    </motion.div>
  );
});

export default BadgeDisplay;

