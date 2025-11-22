/**
 * Генерирует уникальный UUID с fallback для окружений без crypto.randomUUID
 */
export function generateUUID(): string {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  
  // Fallback для окружений без crypto.randomUUID
  // Используем комбинацию timestamp и случайных символов
  return `${Date.now()}_${Math.random().toString(36).substr(2, 9)}_${Math.random().toString(36).substr(2, 9)}`;
}

