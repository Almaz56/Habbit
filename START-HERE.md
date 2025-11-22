# 🚀 Деплой Habbit на сервер - Начните отсюда!

## 📋 Информация о сервере и боте

- **Сервер:** 193.109.69.60
- **Пользователь:** root
- **Пароль:** NB-_euFH%t
- **Telegram бот:** @habbitherobot
- **Токен бота:** 8521807561:AAE4tvDkkswn0Dl5LBGwD3eZulmjCVbE8bM

---

## ⚡ Быстрый старт (3 шага)

### 1️⃣ Создайте .env файл

Создайте файл `.env` в корне проекта:

```env
VITE_TELEGRAM_BOT_TOKEN=8521807561:AAE4tvDkkswn0Dl5LBGwD3eZulmjCVbE8bM
VITE_WEB_APP_URL=http://193.109.69.60
VITE_WEBHOOK_URL=http://193.109.69.60/webhook
```

**См. подробности:** `SETUP-ENV.md`

### 2️⃣ Соберите проект

```bash
npm run build
```

### 3️⃣ Следуйте инструкции деплоя

**Выберите один из вариантов:**

- **Быстрая инструкция:** `QUICK-DEPLOY-SERVER.md` (5 минут)
- **Подробная инструкция:** `deploy-manual.md` (с объяснениями)

---

## 📚 Все инструкции

1. **START-HERE.md** (этот файл) - начните отсюда
2. **SETUP-ENV.md** - настройка переменных окружения
3. **QUICK-DEPLOY-SERVER.md** - быстрый деплой (5 минут)
4. **deploy-manual.md** - подробная инструкция с объяснениями
5. **DEPLOY-INSTRUCTIONS.md** - общая инструкция для Vercel/Netlify

---

## 🎯 Рекомендуемый порядок действий

1. ✅ Создайте `.env` файл (см. `SETUP-ENV.md`)
2. ✅ Соберите проект: `npm run build`
3. ✅ Подключитесь к серверу: `ssh root@193.109.69.60`
4. ✅ Установите зависимости на сервере (см. `QUICK-DEPLOY-SERVER.md`)
5. ✅ Загрузите файлы из `dist/` на сервер
6. ✅ Настройте Nginx (см. `QUICK-DEPLOY-SERVER.md`)
7. ✅ Настройте Telegram Mini App через @BotFather

---

## ⚠️ Важные замечания

### HTTPS для Telegram Mini App

Telegram Mini App **требует HTTPS**. Если у вас нет домена:

1. **Используйте Cloudflare Tunnel** (бесплатно):
   - https://developers.cloudflare.com/cloudflare-one/connections/connect-apps/

2. **Или настройте домен и Let's Encrypt** (см. `deploy-manual.md`)

### Без HTTPS

- Приложение будет работать в браузере
- Telegram Mini App **не будет работать** без HTTPS

---

## 🔧 Решение проблем

### Не могу подключиться по SSH

```bash
ssh-keygen -R 193.109.69.60
ssh -o StrictHostKeyChecking=no root@193.109.69.60
```

### Telegram Mini App не открывается

1. Убедитесь, что используется HTTPS
2. Проверьте URL в настройках @BotFather
3. Проверьте консоль браузера (F12)

---

## 📞 Поддержка

Если возникли проблемы:
1. Проверьте логи на сервере: `tail -f /var/log/nginx/error.log`
2. Проверьте консоль браузера (F12)
3. Убедитесь, что все шаги выполнены

---

## ✅ Чеклист готовности

- [ ] `.env` файл создан с токеном
- [ ] Проект собран (`npm run build`)
- [ ] Подключение к серверу работает
- [ ] Зависимости установлены на сервере
- [ ] Файлы загружены на сервер
- [ ] Nginx настроен
- [ ] HTTPS настроен (для Telegram)
- [ ] Telegram Mini App настроен
- [ ] Приложение работает в браузере
- [ ] Telegram Mini App работает

---

**Удачи с деплоем! 🚀**

