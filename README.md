# React Vite Project - Компоненти Button та Input

Це навчальний проект, створений за допомогою Vite та React, який демонструє використання власних компонентів Button та Input з props та обробниками подій.

## 📝 Опис проекту

Проект включає два переосмислених компоненти:
- **Button** - кнопка з настроюваним текстом, типом та обробником кліку
- **Input** - поле введення з підтримкою різних типів (text, password) та обробником змін

## 🚀 Технології

- React 18
- Vite
- JavaScript (ES6+)
- CSS3

## 📦 Встановлення

1. Клонуйте репозиторій:
```bash
git clone <посилання-на-ваш-репозиторій>
cd my-react-app
```

2. Встановіть залежності:
```bash
npm install
```

3. Запустіть проект у режимі розробки:
```bash
npm run dev
```

4. Відкрийте браузер за адресою: `http://localhost:5173`

## 🏗️ Структура проекту

```
my-react-app/
├── src/
│   ├── components/
│   │   ├── Button.jsx      # Компонент кнопки
│   │   └── Input.jsx       # Компонент поля введення
│   ├── App.jsx             # Головний компонент
│   ├── App.css             # Стилі додатку
│   ├── main.jsx            # Точка входу
│   └── index.css           # Глобальні стилі
├── package.json
├── README.md
└── vite.config.js
```

## 💡 Особливості компонентів

### Button.jsx
Props:
- `text` (string) - текст на кнопці
- `type` (string) - тип кнопки (button, submit) [за замовчуванням: 'button']
- `onClick` (function) - обробник кліку

### Input.jsx
Props:
- `placeholder` (string) - підказка для поля
- `type` (string) - тип поля (text, password, email та ін.) [за замовчуванням: 'text']
- `onChange` (function) - обробник зміни значення

## 🌐 Деплоймент

Проект можна розгорнути на:
- **Vercel**: `npm run build` → підключити GitHub репозиторій
- **Netlify**: `npm run build` → завантажити папку `dist`

### Команди для білду:
```bash
npm run build    # Створити production білд
npm run preview  # Переглянути білд локально
```

## 📚 Корисні команди

```bash
npm run dev      # Запустити сервер розробки
npm run build    # Створити production білд
npm run preview  # Переглянути production білд
npm run lint     # Перевірити код за допомогою ESLint
```

## 🔗 Посилання

- **Демо-версія**: [посилання на Vercel/Netlify]
- **Репозиторій**: [посилання на GitHub]

## 👨‍💻 Автор

[Ваше ім'я]

## 📄 Ліцензія

MIT