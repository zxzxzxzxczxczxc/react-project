# Cherly

Фронтенд интернет-магазина на React.

## Стек

- React (functional components)
- React Router
- JavaScript (ES6+)
- CSS Modules
- Fetch API
- Context API + localStorage
- Vite

## Функционал

- Главная страница
- Каталог товаров
- Детальная страница товара
- Страница входа (UI)
- Корзина
- Оформление заказа (имитация)
- Страница «О магазине»
- Поиск, фильтрация, сортировка
- Loading/Error состояния
- Адаптивная верстка (desktop/tablet/mobile)

## Структура проекта

```text
src/
  components/
    layout/
    product/
    ui/
  context/
  pages/
  hooks/
  services/
  assets/
```

## Как запустить (Windows / macOS / Linux)

### 1. Требования

- Node.js 18+ (рекомендуется LTS)
- npm
- git

Проверка:

```bash
node -v
npm -v
git --version
```

### 2. Установка и запуск

```bash
git clone <URL_ВАШЕГО_РЕПОЗИТОРИЯ>
cd project2
npm install
npm run dev
```

После запуска откройте адрес из терминала.  
По умолчанию проект стартует на `http://127.0.0.1:5174`.  
Если порт занят, Vite поднимется на следующем свободном порту.

### 3. Production-сборка

```bash
npm run build
npm run preview
```

## Скрипты

- `npm run dev` — запуск dev-сервера
- `npm run build` — production-сборка
- `npm run preview` — локальный просмотр production-сборки

## Данные

Источник: [Fake Store API](https://fakestoreapi.com/)
