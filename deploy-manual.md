# 🚀 Ручной деплой Habbit на сервер

## 📋 Информация о сервере

- **IP:** 193.109.69.60
- **Пользователь:** root
- **Пароль:** NB-_euFH%t
- **Telegram бот:** @habbitherobot
- **Telegram токен:** 8521807561:AAE4tvDkkswn0Dl5LBGwD3eZulmjCVbE8bM

---

## 🔧 Шаг 1: Подключение к серверу

```bash
ssh root@193.109.69.60
# Пароль: NB-_euFH%t
```

Если возникает ошибка с known_hosts:
```bash
ssh-keygen -R 193.109.69.60
ssh -o StrictHostKeyChecking=no root@193.109.69.60
```

---

## 📦 Шаг 2: Установка зависимостей на сервере

```bash
# Обновление системы
apt-get update -y

# Установка Node.js 18.x
curl -fsSL https://deb.nodesource.com/setup_18.x | bash -
apt-get install -y nodejs

# Проверка версий
node --version
npm --version

# Установка nginx
apt-get install -y nginx

# Установка PM2 (опционально, для управления процессами)
npm install -g pm2
```

---

## 🔨 Шаг 3: Сборка проекта локально

На вашем компьютере:

```bash
# Перейдите в директорию проекта
cd C:\Users\Админ\Desktop\ДОК\Habbit

# Установите зависимости (если еще не установлены)
npm install

# Соберите проект
npm run build
```

После сборки будет создана папка `dist` с готовыми файлами.

---

## 📤 Шаг 4: Загрузка файлов на сервер

### Вариант 1: Через SCP (Windows PowerShell)

```powershell
# Установите sshpass для Windows или используйте WinSCP
# Или используйте встроенный scp:

# Сначала удалите старый ключ
ssh-keygen -R 193.109.69.60

# Загрузите файлы
scp -r -o StrictHostKeyChecking=no dist/* root@193.109.69.60:/var/www/habbit/
```

### Вариант 2: Через WinSCP или FileZilla

1. Подключитесь к серверу:
   - Host: 193.109.69.60
   - User: root
   - Password: NB-_euFH%t
   - Protocol: SFTP

2. Создайте директорию `/var/www/habbit` на сервере

3. Загрузите все файлы из папки `dist` в `/var/www/habbit`

---

## ⚙️ Шаг 5: Настройка Nginx

На сервере выполните:

```bash
# Создайте конфигурацию nginx
nano /etc/nginx/sites-available/habbit
```

Вставьте следующую конфигурацию:

```nginx
server {
    listen 80;
    server_name 193.109.69.60;  # Замените на ваш домен, если есть
    
    root /var/www/habbit;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Кэширование статических файлов
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # Безопасность
    add_header X-Frame-Options "DENY";
    add_header X-Content-Type-Options "nosniff";
    add_header X-XSS-Protection "1; mode=block";
}
```

Сохраните (Ctrl+O, Enter, Ctrl+X)

```bash
# Создайте символическую ссылку
ln -sf /etc/nginx/sites-available/habbit /etc/nginx/sites-enabled/

# Удалите дефолтную конфигурацию
rm -f /etc/nginx/sites-enabled/default

# Проверьте конфигурацию
nginx -t

# Перезагрузите nginx
systemctl reload nginx
```

---

## 🔒 Шаг 6: Настройка SSL (HTTPS) - Важно для Telegram!

Telegram Mini App требует HTTPS. Настройте Let's Encrypt:

```bash
# Установите certbot
apt-get install -y certbot python3-certbot-nginx

# Получите сертификат (замените на ваш домен)
certbot --nginx -d your-domain.com

# Или если нет домена, используйте IP (но это не будет работать с Telegram)
# В этом случае нужно использовать Cloudflare или другой сервис
```

**Важно:** Если у вас нет домена, Telegram Mini App не будет работать, так как требует HTTPS с валидным сертификатом.

---

## 📱 Шаг 7: Настройка Telegram Mini App

1. **Откройте @BotFather в Telegram**

2. **Создайте Mini App:**
   ```
   /newapp
   ```
   - Выберите бота: @habbitherobot
   - Название: Habbit
   - Описание: Трекер привычек с AI и геймификацией
   - URL: `https://your-domain.com` или `https://193.109.69.60` (если настроен SSL)
   - URL иконки: `https://your-domain.com/icon-192.png`

3. **Настройте команды бота:**
   ```
   /setcommands
   ```
   Выберите @habbitherobot и введите:
   ```
   start - Запустить приложение
   habits - Мои привычки
   stats - Статистика
   remind - Напоминания
   settings - Настройки
   help - Помощь
   ```

---

## 🔧 Шаг 8: Настройка переменных окружения

На сервере создайте файл `.env` в корне проекта (если нужно):

```bash
nano /var/www/habbit/.env
```

Но так как это статический сайт, переменные нужно задать при сборке или использовать другой подход.

**Лучший вариант:** Соберите проект с переменными окружения локально:

```bash
# На вашем компьютере создайте .env файл
VITE_TELEGRAM_BOT_TOKEN=8521807561:AAE4tvDkkswn0Dl5LBGwD3eZulmjCVbE8bM
VITE_WEB_APP_URL=https://your-domain.com
VITE_WEBHOOK_URL=https://your-domain.com/webhook

# Пересоберите проект
npm run build

# Загрузите обновленные файлы на сервер
```

---

## ✅ Шаг 9: Проверка

1. **Откройте в браузере:**
   - `http://193.109.69.60` (или ваш домен)

2. **Проверьте Telegram Mini App:**
   - Откройте бота @habbitherobot
   - Отправьте `/start`
   - Нажмите кнопку "Открыть приложение"

---

## 🔄 Обновление приложения

При обновлении:

```bash
# На вашем компьютере
npm run build

# Загрузите новые файлы
scp -r dist/* root@193.109.69.60:/var/www/habbit/

# На сервере (опционально) очистите кэш nginx
systemctl reload nginx
```

---

## 🛠️ Решение проблем

### Проблема: Не могу подключиться по SSH

```bash
# Удалите старый ключ
ssh-keygen -R 193.109.69.60

# Подключитесь с игнорированием проверки ключа
ssh -o StrictHostKeyChecking=no root@193.109.69.60
```

### Проблема: Nginx не запускается

```bash
# Проверьте конфигурацию
nginx -t

# Проверьте логи
tail -f /var/log/nginx/error.log

# Перезапустите
systemctl restart nginx
```

### Проблема: Telegram Mini App не открывается

1. Убедитесь, что используется HTTPS
2. Проверьте URL в настройках бота
3. Проверьте консоль браузера (F12)

---

## 📝 Чеклист

- [ ] Подключение к серверу работает
- [ ] Node.js установлен
- [ ] Nginx установлен и настроен
- [ ] Проект собран локально
- [ ] Файлы загружены на сервер
- [ ] Nginx конфигурация создана
- [ ] SSL сертификат установлен (для Telegram)
- [ ] Telegram Mini App настроен
- [ ] Приложение открывается в браузере
- [ ] Telegram Mini App работает

---

**Готово! 🎉**

