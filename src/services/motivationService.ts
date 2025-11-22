/**
 * Сервис мотивационных сообщений на основе исследований
 * Решает проблему "все или ничего" мышления и помогает восстановлению после пропусков
 */

export interface MotivationalMessage {
  type: 'recovery' | 'celebration' | 'encouragement' | 'warning';
  title: string;
  message: string;
  emoji: string;
}

class MotivationService {
  // Сообщения для восстановления после пропусков (на основе исследований)
  private recoveryMessages: MotivationalMessage[] = [
    {
      type: 'recovery',
      title: 'Не сдавайся! 💪',
      message: 'Пропуск одного дня - это не провал. Важен общий прогресс, а не совершенство. Продолжай!',
      emoji: '💪'
    },
    {
      type: 'recovery',
      title: 'Вернись в игру! 🎯',
      message: 'Каждый день - это новая возможность. Ты уже проделал отличную работу, просто продолжай!',
      emoji: '🎯'
    },
    {
      type: 'recovery',
      title: 'Прогресс важнее совершенства ✨',
      message: 'Один пропущенный день не отменяет всех твоих достижений. Фокус на прогрессе, а не на идеале!',
      emoji: '✨'
    },
    {
      type: 'recovery',
      title: 'Ты можешь это сделать! 🌟',
      message: 'Исследования показывают, что формирование привычки занимает время. Продолжай, и у тебя получится!',
      emoji: '🌟'
    },
    {
      type: 'recovery',
      title: 'Начни заново! 🔄',
      message: 'Лучшее время начать было вчера, второе лучшее время - сейчас. Давай продолжим!',
      emoji: '🔄'
    }
  ];

  // Сообщения для празднования маленьких побед (Tiny Habits принцип)
  private celebrationMessages: MotivationalMessage[] = [
    {
      type: 'celebration',
      title: 'Отлично! 🎉',
      message: 'Ты выполнил привычку сегодня! Каждое маленькое действие ведет к большим изменениям.',
      emoji: '🎉'
    },
    {
      type: 'celebration',
      title: 'Продолжай в том же духе! ⭐',
      message: 'Ты на правильном пути! Маленькие шаги каждый день создают устойчивые привычки.',
      emoji: '⭐'
    },
    {
      type: 'celebration',
      title: 'Ты молодец! 👏',
      message: 'Каждое выполнение привычки - это победа. Празднуй маленькие успехи!',
      emoji: '👏'
    }
  ];

  // Сообщения-предупреждения о слишком амбициозных целях
  private warningMessages: MotivationalMessage[] = [
    {
      type: 'warning',
      title: 'Начни с малого 🎯',
      message: 'Исследования показывают, что маленькие цели легче достичь. Попробуй начать с меньшего значения и постепенно увеличивать.',
      emoji: '🎯'
    },
    {
      type: 'warning',
      title: 'Tiny Habits принцип 💡',
      message: 'BJ Fogg рекомендует начинать с очень маленьких шагов. Это увеличивает шансы на успех!',
      emoji: '💡'
    }
  ];

  // Сообщения-поощрения для поддержания мотивации
  private encouragementMessages: MotivationalMessage[] = [
    {
      type: 'encouragement',
      title: 'Ты на правильном пути! 🌈',
      message: 'Помни: формирование привычки занимает в среднем 66 дней. Продолжай!',
      emoji: '🌈'
    },
    {
      type: 'encouragement',
      title: 'Каждый день важен 📈',
      message: 'Даже маленький прогресс - это прогресс. Фокус на системах, а не на целях!',
      emoji: '📈'
    }
  ];

  /**
   * Получить сообщение для восстановления после пропуска
   */
  getRecoveryMessage(): MotivationalMessage {
    const messages = this.recoveryMessages;
    return messages[Math.floor(Math.random() * messages.length)];
  }

  /**
   * Получить сообщение для празднования выполнения
   */
  getCelebrationMessage(streak?: number): MotivationalMessage {
    if (streak && streak > 0) {
      // Специальные сообщения для серий
      if (streak === 7) {
        return {
          type: 'celebration',
          title: 'Неделя подряд! 🎊',
          message: 'Ты выполняешь привычку уже неделю! Это отличный старт для формирования устойчивой привычки.',
          emoji: '🎊'
        };
      }
      if (streak === 30) {
        return {
          type: 'celebration',
          title: 'Месяц подряд! 🏆',
          message: 'Невероятно! Ты выполняешь привычку уже месяц. Ты на пути к формированию устойчивой привычки!',
          emoji: '🏆'
        };
      }
      if (streak === 66) {
        return {
          type: 'celebration',
          title: '66 дней! 🎉',
          message: 'Поздравляю! Исследования показывают, что 66 дней - средний срок формирования привычки. Ты это сделал!',
          emoji: '🎉'
        };
      }
    }
    
    const messages = this.celebrationMessages;
    return messages[Math.floor(Math.random() * messages.length)];
  }

  /**
   * Получить предупреждение о слишком амбициозной цели
   */
  getWarningMessage(): MotivationalMessage {
    const messages = this.warningMessages;
    return messages[Math.floor(Math.random() * messages.length)];
  }

  /**
   * Получить сообщение-поощрение
   */
  getEncouragementMessage(): MotivationalMessage {
    const messages = this.encouragementMessages;
    return messages[Math.floor(Math.random() * messages.length)];
  }

  /**
   * Проверить, не слишком ли амбициозная цель
   * На основе исследований: цели >5 для ежедневных привычек часто слишком сложны
   */
  isGoalTooAmbitious(target: number, frequency: 'daily' | 'weekly' | 'monthly'): boolean {
    switch (frequency) {
      case 'daily':
        return target > 5; // Для ежедневных привычек >5 может быть слишком
      case 'weekly':
        return target > 20; // Для еженедельных >20
      case 'monthly':
        return target > 50; // Для ежемесячных >50
      default:
        return false;
    }
  }

  /**
   * Предложить более реалистичную цель
   */
  suggestRealisticGoal(target: number, frequency: 'daily' | 'weekly' | 'monthly'): number {
    switch (frequency) {
      case 'daily':
        return Math.min(target, 3); // Максимум 3 для ежедневных
      case 'weekly':
        return Math.min(target, 10); // Максимум 10 для еженедельных
      case 'monthly':
        return Math.min(target, 30); // Максимум 30 для ежемесячных
      default:
        return target;
    }
  }

  /**
   * Определить, была ли прервана серия
   */
  isStreakBroken(
    currentStreak: number,
    lastCompletedDate: string | undefined,
    today: string
  ): boolean {
    if (!lastCompletedDate || currentStreak === 0) return false;
    
    const lastDate = new Date(lastCompletedDate);
    const todayDate = new Date(today);
    const daysDiff = Math.floor((todayDate.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24));
    
    // Если прошло больше 1 дня с последнего выполнения и была серия >0
    return daysDiff > 1 && currentStreak === 0;
  }
}

export default new MotivationService();

