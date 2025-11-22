import { motion } from 'framer-motion';
import { useAI } from '../context/AIContext';
import { Brain, TrendingUp, AlertTriangle, Lightbulb, Target, Zap } from 'lucide-react';

export default function AIInsights() {
  const { state, analyzeUserPatterns, generateRecommendations, predictRisks } = useAI();

  const getInsightIcon = (type: string) => {
    switch (type) {
      case 'pattern': return <TrendingUp className="w-5 h-5" />;
      case 'prediction': return <Target className="w-5 h-5" />;
      case 'recommendation': return <Lightbulb className="w-5 h-5" />;
      case 'warning': return <AlertTriangle className="w-5 h-5" />;
      default: return <Brain className="w-5 h-5" />;
    }
  };

  const getInsightColor = (type: string) => {
    switch (type) {
      case 'pattern': return 'text-blue-600 bg-blue-100';
      case 'prediction': return 'text-purple-600 bg-purple-100';
      case 'recommendation': return 'text-green-600 bg-green-100';
      case 'warning': return 'text-orange-600 bg-orange-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const insightVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  if (state.isLoading) {
    return (
      <motion.div
        className="glass-effect p-6 rounded-2xl shadow-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
            <Brain className="w-4 h-4 text-blue-600 animate-pulse" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900">AI Анализ</h3>
        </div>
        <div className="space-y-3">
          <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
          <div className="h-4 bg-gray-200 rounded w-3/4 animate-pulse"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2 animate-pulse"></div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      className="space-y-6"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Заголовок с кнопками */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
            <Brain className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">AI Коуч</h2>
            <p className="text-sm text-gray-600">Персональные инсайты и рекомендации</p>
          </div>
        </div>
        
        <div className="flex space-x-2">
          <motion.button
            onClick={analyzeUserPatterns}
            className="px-3 py-2 bg-blue-100 text-blue-700 rounded-lg text-sm font-medium hover:bg-blue-200 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <TrendingUp className="w-4 h-4 inline mr-1" />
            Анализ
          </motion.button>
          
          <motion.button
            onClick={generateRecommendations}
            className="px-3 py-2 bg-green-100 text-green-700 rounded-lg text-sm font-medium hover:bg-green-200 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Lightbulb className="w-4 h-4 inline mr-1" />
            Советы
          </motion.button>
          
          <motion.button
            onClick={predictRisks}
            className="px-3 py-2 bg-orange-100 text-orange-700 rounded-lg text-sm font-medium hover:bg-orange-200 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <AlertTriangle className="w-4 h-4 inline mr-1" />
            Риски
          </motion.button>
        </div>
      </div>

      {/* AI Инсайты */}
      {state.insights.length > 0 && (
        <motion.div
          className="glass-effect p-6 rounded-2xl shadow-sm"
          variants={insightVariants}
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Brain className="w-5 h-5 mr-2 text-blue-600" />
            Анализ паттернов
          </h3>
          <div className="space-y-4">
            {state.insights.map((insight) => (
              <motion.div
                key={insight.id}
                className="flex items-start space-x-3 p-4 bg-gray-50 rounded-xl"
                whileHover={{ scale: 1.02 }}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${getInsightColor(insight.type)}`}>
                  {getInsightIcon(insight.type)}
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900">{insight.title}</h4>
                  <p className="text-gray-600 text-sm mt-1">{insight.message}</p>
                  <div className="flex items-center mt-2">
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${insight.confidence * 100}%` }}
                      />
                    </div>
                    <span className="text-xs text-gray-500 ml-2">
                      {Math.round(insight.confidence * 100)}%
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Рекомендации */}
      {state.recommendations.length > 0 && (
        <motion.div
          className="glass-effect p-6 rounded-2xl shadow-sm"
          variants={insightVariants}
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Lightbulb className="w-5 h-5 mr-2 text-green-600" />
            Персональные рекомендации
          </h3>
          <div className="space-y-3">
            {state.recommendations.map((recommendation, index) => (
              <motion.div
                key={index}
                className="flex items-start space-x-3 p-3 bg-green-50 rounded-lg"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-green-600 text-sm font-bold">{index + 1}</span>
                </div>
                <p className="text-gray-700 text-sm">{recommendation}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Предупреждения о рисках */}
      {state.riskInsights.length > 0 && (
        <motion.div
          className="glass-effect p-6 rounded-2xl shadow-sm border-l-4 border-orange-400"
          variants={insightVariants}
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <AlertTriangle className="w-5 h-5 mr-2 text-orange-600" />
            Предупреждения о рисках
          </h3>
          <div className="space-y-3">
            {state.riskInsights.map((risk) => (
              <motion.div
                key={risk.id}
                className="flex items-start space-x-3 p-4 bg-orange-50 rounded-lg border border-orange-200"
                whileHover={{ scale: 1.02 }}
              >
                <AlertTriangle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-medium text-orange-900">{risk.title}</h4>
                  <p className="text-orange-700 text-sm mt-1">{risk.message}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Пустое состояние */}
      {state.insights.length === 0 && state.recommendations.length === 0 && state.riskInsights.length === 0 && (
        <motion.div
          className="glass-effect p-8 rounded-2xl shadow-sm text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-100 to-purple-100 flex items-center justify-center mx-auto mb-4">
            <Brain className="w-8 h-8 text-blue-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Начните отслеживать привычки
          </h3>
          <p className="text-gray-600 mb-4">
            AI-коуч проанализирует ваши данные и даст персональные рекомендации
          </p>
          <motion.button
            onClick={analyzeUserPatterns}
            className="btn-primary flex items-center space-x-2 mx-auto"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Zap className="w-4 h-4" />
            <span>Запустить анализ</span>
          </motion.button>
        </motion.div>
      )}
    </motion.div>
  );
}
