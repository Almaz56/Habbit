# 🚀 Инструкция по деплою Habbit на сервер

## ✅ Подготовка завершена!

Проект готов к деплою. Все файлы настроены:
- ✅ `vercel.json` - конфигурация для Vercel
- ✅ `netlify.toml` - конфигурация для Netlify
- ✅ `.vercelignore` - исключения для деплоя
- ✅ `index.html` - добавлен Telegram Web App SDK
- ✅ `env.example` - обновлен для Vite переменных
- ✅ Сборка проходит успешно

---

## 🚀 Быстрый деплой (5 минут)

### Вариант 1: Vercel (Рекомендуется)

```bash
# 1. Установите Vercel CLI
npm i -g vercel

# 2. Войдите в аккаунт
vercel login

# 3. Разверните приложение
vercel --prod
```

После деплоя вы получите URL вида: `https://habbit-xxx.vercel.app`

### Вариант 2: Через GitHub + Vercel

1. **Создайте репозиторий:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/your-username/habbit.git
   git push -u origin main
   ```

2. **Подключите к Vercel:**
   - Зайдите на [vercel.com](https://vercel.com)
   - Нажмите "New Project"
   - Импортируйте репозиторий
   - Vercel автоматически определит настройки

3. **Настройте переменные окружения:**
   - Settings → Environment Variables
   - Добавьте (опционально):
     - `VITE_TELEGRAM_BOT_TOKEN` - токен бота
     - `VITE_WEB_APP_URL` - ваш URL после деплоя
     - `VITE_WEBHOOK_URL` - URL для webhook

---

## 📱 Настройка Telegram Mini App

### Шаг 1: Создайте бота

1. Найдите **@BotFather** в Telegram
2. Отправьте `/newbot`
3. Введите имя: `Habbit Tracker`
4. Введите username: `habbit_tracker_bot` (должен заканчиваться на `_bot`)
5. **Сохраните токен!** (например: `123456789:ABCdefGHIjklMNOpqrsTUVwxyz`)

### Шаг 2: Создайте Mini App

1. Отправьте `/newapp` @BotFather
2. Выберите вашего бота
3. Введите данные:
   - **Название:** `Habbit`
   - **Описание:** `Трекер привычек с AI и геймификацией`
   - **URL:** `https://your-project.vercel.app` (ваш URL после деплоя)
   - **URL иконки:** `https://your-project.vercel.app/icon-192.png`
   - **Short name:** `habbit`

### Шаг 3: Настройте команды бота

Отправьте @BotFather:
```
/setcommands
```

Выберите бота и введите:
```
start - Запустить приложение
habits - Мои привычки
stats - Статистика
remind - Напоминания
settings - Настройки
help - Помощь
```

### Шаг 4: Обновите переменные окружения

После получения URL от Vercel:

1. Зайдите в настройки проекта Vercel
2. Environment Variables → Add
3. Добавьте:
   - `VITE_TELEGRAM_BOT_TOKEN` = ваш токен бота
   - `VITE_WEB_APP_URL` = ваш URL (например: `https://habbit-xxx.vercel.app`)
   - `VITE_WEBHOOK_URL` = ваш URL + `/webhook` (опционально)

4. **Перезапустите деплой** (Redeploy)

---

## ✅ Проверка после деплоя

### 1. Проверка приложения в браузере

- [ ] Откройте URL в браузере
- [ ] Проверьте, что приложение загружается
- [ ] Проверьте работу всех функций
- [ ] Проверьте навигацию (Главная, Привычки, Достижения, Профиль)

### 2. Проверка Telegram Mini App

- [ ] Откройте бота в Telegram
- [ ] Нажмите кнопку "Открыть приложение" или отправьте `/start`
- [ ] Проверьте, что приложение открывается
- [ ] Проверьте работу функций в Telegram

### 3. Проверка PWA

- [ ] Откройте DevTools (F12)
- [ ] Application → Service Workers
- [ ] Проверьте, что Service Worker зарегистрирован

---

## 🔧 Решение проблем

### Проблема: Приложение не загружается

**Решение:**
1. Проверьте консоль браузера (F12)
2. Проверьте логи в Vercel Dashboard → Deployments
3. Убедитесь, что сборка прошла успешно

### Проблема: Telegram Mini App не открывается

**Решение:**
1. Убедитесь, что URL в настройках бота правильный (HTTPS обязателен)
2. Проверьте, что Telegram Web App SDK загружается (консоль браузера)
3. Убедитесь, что переменные окружения установлены

### Проблема: Переменные окружения не работают

**Решение:**
1. Убедитесь, что переменные начинаются с `VITE_`
2. Перезапустите деплой после изменения переменных
3. Проверьте, что переменные добавлены в настройках Vercel

---

## 📚 Полезные ссылки

- [Vercel Documentation](https://vercel.com/docs)
- [Telegram Bot API](https://core.telegram.org/bots/api)
- [Telegram Mini Apps](https://core.telegram.org/bots/webapps)
- [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html)

---

## 🎉 Готово!

После успешного деплоя:

1. ✅ Приложение доступно по URL
2. ✅ Telegram Mini App работает
3. ✅ PWA установлено
4. ✅ Все функции работают

**Следующие шаги:**
- Настройте домен (опционально)
- Настройте аналитику
- Настройте мониторинг

---

## 📝 Чеклист деплоя

- [ ] Проект собран успешно (`npm run build`)
- [ ] Репозиторий создан на GitHub (опционально)
- [ ] Проект развернут на Vercel
- [ ] URL получен и сохранен
- [ ] Telegram бот создан
- [ ] Mini App настроен в @BotFather
- [ ] Переменные окружения установлены
- [ ] Приложение проверено в браузере
- [ ] Telegram Mini App проверен
- [ ] Все функции работают

---

**Удачи с деплоем! 🚀**

