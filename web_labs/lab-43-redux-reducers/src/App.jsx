
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addItem } from './actions/itemActions';
import ItemList from './components/ItemList';
import './App.css';

function App() {
  const [text, setText] = useState('');
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (text.trim() !== '') {
      dispatch(addItem(text));
      setText('');
    }
  };

  return (
    <div className="app">
      <h1>Мій список завдань</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Введіть нове завдання..."
        />

        <button type="submit">Додати</button>
      </form>

      <ItemList />
    </div>
  );
}

export default App;
