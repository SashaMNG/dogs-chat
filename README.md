# Проект с выводом карточек с постами и возможностью регистрации

## Стек проекта: React + TypeScript + Redux Toolkit + React Router + SCSS (модули) + Vite

### Запустить проект 
npm install   # Установка зависимостей
npm run dev   # Запуск dev-сервера

### Запуск через Docker
docker build -t posts-app . && docker run -d -p 8080:80 posts-app

### Функционал приложения

Работа с постами

- Загрузка данных с API (GET https://jsonplaceholder.typicode.com/posts)
- Сохранение постов в Redux Store
- Отображение в виде карточек на главной странице

Авторизация

- Нажмите Sign In → переход на страницу входа
- Введите username → отправка запроса на:
  GET https://jsonplaceholder.typicode.com/users?username=<введенный_username>

Успех: редирект на главную страницу

Ошибка: уведомление "Пользователь не найден"
