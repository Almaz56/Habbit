import { useEffect, useCallback, useMemo, useState } from 'react';

// Простая реализация debounce
function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

// Хук для оптимизации производительности
export function usePerformanceOptimization() {
  // Мемоизация тяжелых вычислений
  const memoizedCalculations = useMemo(() => {
    return {
      // Кэширование вычислений статистики
      calculateStats: (habits: any[], records: any[]) => {
        const today = new Date().toISOString().split('T')[0];
        const completedToday = records.filter(r => r.date === today).length;
        const totalHabits = habits.length;
        const completionRate = totalHabits > 0 ? (completedToday / totalHabits) * 100 : 0;
        
        return {
          completedToday,
          totalHabits,
          completionRate,
          weeklyStats: calculateWeeklyStats(records),
          monthlyStats: calculateMonthlyStats(records)
        };
      }
    };
  }, []);

  // Дебаунсинг для частых операций
  const debouncedSave = useCallback(
    debounce((data: any, key: string) => {
      try {
        localStorage.setItem(key, JSON.stringify(data));
      } catch (error) {
        console.error('Ошибка сохранения в localStorage:', error);
      }
    }, 300),
    []
  );

  // Оптимизация рендеринга списков
  const optimizeListRendering = useCallback((items: any[], maxItems: number = 50) => {
    if (items.length <= maxItems) return items;
    
    // Виртуализация для больших списков
    return items.slice(0, maxItems);
  }, []);

  // Ленивая загрузка компонентов
  const lazyLoadComponent = useCallback((importFn: () => Promise<any>) => {
    return import('react').then(React => React.lazy(importFn));
  }, []);

  // Оптимизация изображений
  const optimizeImage = useCallback((src: string, width?: number, height?: number) => {
    if (!src) return src;
    
    // Добавляем параметры оптимизации
    const url = new URL(src);
    if (width) url.searchParams.set('w', width.toString());
    if (height) url.searchParams.set('h', height.toString());
    url.searchParams.set('q', '80'); // Качество 80%
    url.searchParams.set('f', 'auto'); // Автоматический формат
    
    return url.toString();
  }, []);

  // Предзагрузка критических ресурсов
  const preloadCriticalResources = useCallback(() => {
    // Предзагрузка шрифтов
    const fontLinks = [
      'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap'
    ];
    
    fontLinks.forEach(href => {
      const link = document.createElement('link');
      link.rel = 'preload';
      link.as = 'style';
      link.href = href;
      document.head.appendChild(link);
    });
  }, []);

  // Оптимизация анимаций
  const optimizeAnimations = useCallback(() => {
    // Проверяем предпочтения пользователя
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (prefersReducedMotion) {
      // Отключаем анимации для пользователей с предпочтением уменьшенного движения
      document.documentElement.style.setProperty('--animation-duration', '0s');
    }
  }, []);

  // Мониторинг производительности
  const monitorPerformance = useCallback(() => {
    if ('performance' in window) {
      // Измеряем время загрузки
      window.addEventListener('load', () => {
        const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
        console.log(`Время загрузки: ${loadTime}ms`);
        
        // Отправляем метрики (в реальном приложении)
        if (loadTime > 3000) {
          console.warn('Медленная загрузка страницы');
        }
      });
    }
  }, []);

  // Инициализация оптимизаций
  useEffect(() => {
    preloadCriticalResources();
    optimizeAnimations();
    monitorPerformance();
  }, [preloadCriticalResources, optimizeAnimations, monitorPerformance]);

  return {
    memoizedCalculations,
    debouncedSave,
    optimizeListRendering,
    lazyLoadComponent,
    optimizeImage,
    monitorPerformance
  };
}

// Вспомогательные функции
function calculateWeeklyStats(records: any[]) {
  const weekAgo = new Date();
  weekAgo.setDate(weekAgo.getDate() - 7);
  
  const weeklyRecords = records.filter(r => new Date(r.date) >= weekAgo);
  return {
    total: weeklyRecords.length,
    uniqueDays: new Set(weeklyRecords.map(r => r.date)).size,
    averagePerDay: weeklyRecords.length / 7
  };
}

function calculateMonthlyStats(records: any[]) {
  const monthAgo = new Date();
  monthAgo.setMonth(monthAgo.getMonth() - 1);
  
  const monthlyRecords = records.filter(r => new Date(r.date) >= monthAgo);
  return {
    total: monthlyRecords.length,
    uniqueDays: new Set(monthlyRecords.map(r => r.date)).size,
    averagePerDay: monthlyRecords.length / 30
  };
}

// Хук для виртуализации списков
export function useVirtualization(items: any[], itemHeight: number, containerHeight: number) {
  const [scrollTop, setScrollTop] = useState(0);
  
  const visibleStart = Math.floor(scrollTop / itemHeight);
  const visibleEnd = Math.min(visibleStart + Math.ceil(containerHeight / itemHeight), items.length);
  
  const visibleItems = items.slice(visibleStart, visibleEnd);
  const totalHeight = items.length * itemHeight;
  const offsetY = visibleStart * itemHeight;
  
  return {
    visibleItems,
    totalHeight,
    offsetY,
    setScrollTop
  };
}

// Хук для мемоизации дорогих вычислений
export function useExpensiveCalculation<T>(
  calculation: () => T,
  dependencies: any[]
): T {
  return useMemo(calculation, dependencies);
}

// Хук для дебаунсинга
export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);
  
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);
    
    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);
  
  return debouncedValue;
}

// Хук для ленивой загрузки
export function useLazyLoad(threshold: number = 0.1) {
  const [isVisible, setIsVisible] = useState(false);
  const [ref, setRef] = useState<HTMLElement | null>(null);
  
  useEffect(() => {
    if (!ref) return;
    
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    
    observer.observe(ref);
    
    return () => observer.disconnect();
  }, [ref, threshold]);
  
  return { ref: setRef, isVisible };
}
