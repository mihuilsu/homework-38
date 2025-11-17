import { useState } from 'react';
import Button from './components/Button';
import Input from './components/Input';
import './index.css';

function App() {
  const [inputValue, setInputValue] = useState('');
  const [passwordValue, setPasswordValue] = useState('');

  const handleInputChange = (e) => {
    setInputValue(e.target.value);
    console.log('Text input:', e.target.value);
  };

  const handlePasswordChange = (e) => {
    setPasswordValue(e.target.value);
    console.log('Password input:', e.target.value);
  };

  const handleButtonClick = () => {
    alert(`Ви ввели: ${inputValue}`);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Форма відправлена!');
    console.log('Пароль:', passwordValue);
    alert(`Форма відправлена успішно! Довжина пароля: ${passwordValue.length} символів`);
  };

  return (
    <div className="app-container">
      <h1>React Vite Project</h1>
      <p className="subtitle">Приклад використання компонентів Button та Input</p>

      <div className="demo-section">
        <h2>Приклад 1: Текстове поле та кнопка</h2>
        <div className="input-group">
          <Input
            placeholder="Введіть ваше ім'я"
            type="text"
            onChange={handleInputChange}
          />
        </div>
        <Button
          text="Показати значення"
          type="button"
          onClick={handleButtonClick}
        />
        {inputValue && (
          <p className="result">Поточне значення: <strong>{inputValue}</strong></p>
        )}
      </div>

      <div className="demo-section">
        <h2>Приклад 2: Форма з паролем</h2>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <Input
              placeholder="Введіть пароль"
              type="password"
              onChange={handlePasswordChange}
            />
          </div>
          <Button
            text="Відправити форму"
            type="submit"
            onClick={() => { }}
          />
        </form>
      </div>
    </div>
  );
}

export default App;