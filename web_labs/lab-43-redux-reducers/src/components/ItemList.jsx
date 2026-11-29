
import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  addItem,
  removeItem,
  clearItems,
} from '../actions/itemActions';

function ItemList() {
  const [text, setText] = useState('');

  const items = useSelector((state) => state);
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (text.trim() !== '') {
      dispatch(addItem(text));
      setText('');
    }
  };

  return (
    <div className="item-list">
      <h2>Мій список елементів Redux</h2>

      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Введіть новий елемент"
      />

      <button onClick={handleAdd}>
        Додати
      </button>

      <ul>
        {items.map((item) => (
          <li key={item.id}>
            {item.text}
            <button onClick={() => dispatch(removeItem(item.id))}>
              Видалити
            </button>
          </li>
        ))}
      </ul>

      <button onClick={() => dispatch(clearItems())}>
        Очистити список
      </button>
    </div>
  );
}

export default ItemList;
