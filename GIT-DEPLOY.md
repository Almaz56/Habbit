# 🚀 Деплой через GitHub на сервер

## 📋 План действий

1. Инициализация Git репозитория
2. Создание репозитория на GitHub
3. Загрузка кода на GitHub
4. Настройка автоматического деплоя на сервер

---

## 🔧 Шаг 1: Инициализация Git

```bash
# Инициализация репозитория
git init

# Добавление всех файлов
git add .

# Первый коммит
git commit -m "Initial commit: Habbit tracker app"
```

---

## 📤 Шаг 2: Создание репозитория на GitHub

1. Зайдите на [github.com](https://github.com)
2. Нажмите "New repository"
3. Название: `habbit` (или любое другое)
4. Описание: `Трекер привычек с AI и геймификацией`
5. Выберите **Private** (рекомендуется, так как есть токены)
6. **НЕ** добавляйте README, .gitignore, license (они уже есть)
7. Нажмите "Create repository"

---

## 🔗 Шаг 3: Подключение к GitHub

```bash
# Добавьте remote (замените YOUR_USERNAME на ваш GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/habbit.git

# Или через SSH (если настроен):
# git remote add origin git@github.com:YOUR_USERNAME/habbit.git

# Переименуйте ветку в main (если нужно)
git branch -M main

# Загрузите код на GitHub
git push -u origin main
```

---

## 🖥️ Шаг 4: Настройка сервера для деплоя с GitHub

### Вариант A: Автоматический деплой через скрипт

Создайте скрипт на сервере для автоматического деплоя:

```bash
# Подключитесь к серверу
ssh root@193.109.69.60

# Создайте скрипт деплоя
nano /root/deploy-habbit.sh
```

Вставьте содержимое (см. файл `server-deploy.sh`):

```bash
#!/bin/bash
cd /var/www/habbit
git pull origin main
npm install
npm run build
systemctl reload nginx
echo "✅ Деплой завершен!"
```

Сделайте скрипт исполняемым:
```bash
chmod +x /root/deploy-habbit.sh
```

### Вариант B: Ручной деплой

```bash
# На сервере
cd /var/www/habbit
git pull origin main
npm install
npm run build
systemctl reload nginx
```

---

## 🔐 Шаг 5: Настройка SSH ключей на сервере

Для автоматического деплоя нужно настроить SSH доступ с сервера к GitHub:

```bash
# На сервере
ssh-keygen -t ed25519 -C "habbit-deploy"
# Нажмите Enter для всех вопросов

# Покажите публичный ключ
cat ~/.ssh/id_ed25519.pub
```

Скопируйте вывод и добавьте в GitHub:
1. GitHub → Settings → SSH and GPG keys
2. New SSH key
3. Вставьте ключ
4. Save

---

## ⚙️ Шаг 6: Первоначальная настройка на сервере

```bash
# Подключитесь к серверу
ssh root@193.109.69.60

# Установите зависимости (если еще не установлены)
apt-get update -y
curl -fsSL https://deb.nodesource.com/setup_18.x | bash -
apt-get install -y nodejs nginx git

# Создайте директорию
mkdir -p /var/www/habbit

# Клонируйте репозиторий
cd /var/www
git clone https://github.com/YOUR_USERNAME/habbit.git habbit

# Или если используете SSH:
# git clone git@github.com:YOUR_USERNAME/habbit.git habbit

# Установите зависимости
cd habbit
npm install

# Создайте .env файл
nano .env
```

Вставьте в `.env`:
```env
VITE_TELEGRAM_BOT_TOKEN=8521807561:AAE4tvDkkswn0Dl5LBGwD3eZulmjCVbE8bM
VITE_WEB_APP_URL=http://193.109.69.60
VITE_WEBHOOK_URL=http://193.109.69.60/webhook
```

```bash
# Соберите проект
npm run build

# Настройте nginx (см. QUICK-DEPLOY-SERVER.md)
# ...
```

---

## 🔄 Шаг 7: Автоматический деплой

### Через GitHub Actions (рекомендуется)

Создайте файл `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Server

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v3
    
    - name: Deploy to server
      uses: appleboy/ssh-action@master
      with:
        host: 193.109.69.60
        username: root
        key: ${{ secrets.SSH_PRIVATE_KEY }}
        script: |
          cd /var/www/habbit
          git pull origin main
          npm install
          npm run build
          systemctl reload nginx
```

Добавьте SSH ключ в GitHub Secrets:
1. GitHub → Settings → Secrets and variables → Actions
2. New repository secret
3. Name: `SSH_PRIVATE_KEY`
4. Value: приватный SSH ключ сервера

### Или через webhook

Настройте webhook на GitHub для автоматического деплоя при push.

---

## 📝 Команды для работы

### Локально

```bash
# Внесли изменения
git add .
git commit -m "Описание изменений"
git push origin main
```

### На сервере (ручной деплой)

```bash
ssh root@193.109.69.60
cd /var/www/habbit
git pull origin main
npm install
npm run build
systemctl reload nginx
```

---

## ✅ Преимущества деплоя через Git

- ✅ Версионность кода
- ✅ Легкое откатывание изменений
- ✅ История изменений
- ✅ Возможность автоматизации
- ✅ Работа в команде
- ✅ Бэкапы кода

---

## 🔒 Безопасность

**Важно:**
- Не коммитьте `.env` файл (он в .gitignore)
- Используйте GitHub Secrets для токенов
- Настройте SSH ключи правильно
- Используйте приватные репозитории

---

**Готово! 🎉**

