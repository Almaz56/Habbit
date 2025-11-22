# ⚡ Быстрый деплой Habbit

## 🚀 За 5 минут на Vercel

### Шаг 1: Подготовка

```bash
# Убедитесь, что проект собирается
npm run build
```

### Шаг 2: Деплой через CLI

```bash
# Установите Vercel CLI (если еще не установлен)
npm i -g vercel

# Войдите в аккаунт
vercel login

# Разверните
vercel --prod
```

### Шаг 3: Настройка Telegram Mini App

1. **Создайте бота:**
   - Найдите @BotFather в Telegram
   - Отправьте `/newbot`
   - Сохраните токен

2. **Создайте Mini App:**
   - Отправьте `/newapp` @BotFather
   - URL: `https://your-project.vercel.app` (из шага 2)
   - Иконка: `https://your-project.vercel.app/icon-192.png`

3. **Настройте переменные в Vercel:**
   - Зайдите в настройки проекта
   - Environment Variables → Add
   - `VITE_TELEGRAM_BOT_TOKEN` = ваш токен
   - `VITE_WEB_APP_URL` = ваш URL
   - Перезапустите деплой

### Готово! ✅

Откройте бота в Telegram и нажмите "Открыть приложение"

---

## 📝 Через GitHub (Рекомендуется)

1. **Создайте репозиторий:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/your-username/habbit.git
   git push -u origin main
   ```

2. **Подключите к Vercel:**
   - vercel.com → New Project
   - Импортируйте репозиторий
   - Автоматический деплой при каждом push

3. **Настройте переменные окружения** (как в шаге 3 выше)

---

## 🔗 Полезные ссылки

- [Полная инструкция](./DEPLOY.md)
- [Vercel Dashboard](https://vercel.com/dashboard)
- [Telegram Bot API](https://core.telegram.org/bots/api)

