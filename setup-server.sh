#!/bin/bash

# Скрипт для первоначальной настройки сервера

SERVER_IP="193.109.69.60"
SERVER_USER="root"

echo "🔧 Настройка сервера для Habbit..."

ssh -o StrictHostKeyChecking=no $SERVER_USER@$SERVER_IP << 'ENDSSH'
    # Обновление системы
    echo "📦 Обновление системы..."
    apt-get update -y
    apt-get upgrade -y

    # Установка Node.js 18.x
    echo "📦 Установка Node.js..."
    if ! command -v node &> /dev/null; then
        curl -fsSL https://deb.nodesource.com/setup_18.x | bash -
        apt-get install -y nodejs
    fi
    echo "✅ Node.js $(node --version) установлен"
    echo "✅ npm $(npm --version) установлен"

    # Установка nginx
    echo "📦 Установка nginx..."
    if ! command -v nginx &> /dev/null; then
        apt-get install -y nginx
    fi
    echo "✅ Nginx установлен"

    # Установка PM2
    echo "📦 Установка PM2..."
    if ! command -v pm2 &> /dev/null; then
        npm install -g pm2
    fi
    echo "✅ PM2 установлен"

    # Создание директории для приложения
    echo "📁 Создание директорий..."
    mkdir -p /var/www/habbit
    chown -R www-data:www-data /var/www/habbit
    echo "✅ Директория /var/www/habbit создана"

    # Настройка firewall (если установлен ufw)
    if command -v ufw &> /dev/null; then
        echo "🔥 Настройка firewall..."
        ufw allow 22/tcp
        ufw allow 80/tcp
        ufw allow 443/tcp
        echo "✅ Firewall настроен"
    fi

    echo "✅ Настройка сервера завершена!"
ENDSSH

echo "🎉 Сервер готов к деплою!"

