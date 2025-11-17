# React Vite Project - Компоненти Button та Input

Це навчальний проект, створений за допомогою Vite та React, який демонструє використання власних компонентів Button та Input з props та обробниками подій.

![React](https://img.shields.io/badge/-ReactJs-61DAFB?logo=react&logoColor=white&style=for-the-badge)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=Vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow?style=for-the-badge&logo=javascript)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

---

## 📝 Опис проекту

Проект включає два переосмислених компоненти:
- **Button** - кнопка з настроюваним текстом, типом та обробником кліку
- **Input** - поле введення з підтримкою різних типів (text, password) та обробником змін

## 🚀 Технології

- React 19
- Vite
- JavaScript (ES6+)
- HTML5
- CSS3

## 📦 Встановлення

1. Клонуйте репозиторій:
```bash
git clone https://github.com/mihuilsu/homework-38
cd homework-38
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
homework-38/
├── src/
│   ├── components/
│   │   ├── Button.jsx      # Компонент кнопки
│   │   └── Input.jsx       # Компонент поля введення
│   ├── App.jsx             # Головний компонент
│   ├── main.jsx            # Точка входу
│   └── index.css           # Глобальні стилі
├── package.json
├── package-lock.json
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

## 🔗 Посилання

- **Демо-версія**: [посилання на Vercel](https://homework-38-pied.vercel.app/)

## 📄 Ліцензія

MIT
