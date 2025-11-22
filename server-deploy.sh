#!/bin/bash

# Скрипт для деплоя Habbit с GitHub на сервер
# Использование: ./server-deploy.sh

set -e  # Остановка при ошибке

APP_DIR="/var/www/habbit"
GIT_REPO="https://github.com/YOUR_USERNAME/habbit.git"  # Замените на ваш репозиторий

echo "🚀 Начинаем деплой Habbit..."

# Переход в директорию приложения
cd $APP_DIR || {
    echo "❌ Директория $APP_DIR не найдена. Создаю..."
    mkdir -p $APP_DIR
    cd $APP_DIR
    git clone $GIT_REPO .
}

# Обновление кода
echo "📥 Обновление кода с GitHub..."
git fetch origin
git reset --hard origin/main
git pull origin main

# Установка зависимостей
echo "📦 Установка зависимостей..."
npm install --production=false

# Проверка .env файла
if [ ! -f .env ]; then
    echo "⚠️  .env файл не найден. Создаю из примера..."
    if [ -f .env.example ]; then
        cp .env.example .env
        echo "📝 Отредактируйте .env файл с вашими настройками!"
    else
        echo "❌ .env.example не найден. Создайте .env вручную!"
        exit 1
    fi
fi

# Сборка проекта
echo "🔨 Сборка проекта..."
npm run build

# Проверка сборки
if [ ! -d "dist" ]; then
    echo "❌ Ошибка сборки: папка dist не создана"
    exit 1
fi

# Копирование файлов в веб-директорию (если нужно)
# Если nginx указывает на dist/, то этот шаг не нужен
# cp -r dist/* /var/www/habbit/

# Перезагрузка nginx
echo "🔄 Перезагрузка nginx..."
if systemctl is-active --quiet nginx; then
    nginx -t && systemctl reload nginx
    echo "✅ Nginx перезагружен"
else
    echo "⚠️  Nginx не запущен. Запускаю..."
    systemctl start nginx
fi

# Очистка старых файлов (опционально)
echo "🧹 Очистка кэша npm..."
npm cache clean --force

echo "✅ Деплой завершен успешно!"
echo "🌐 Приложение доступно по адресу: http://193.109.69.60"

