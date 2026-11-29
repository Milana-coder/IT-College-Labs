
export const ADD_ITEM = 'ADD_ITEM';
export const REMOVE_ITEM = 'REMOVE_ITEM';
export const CLEAR_ITEMS = 'CLEAR_ITEMS';

export const addItem = (text) => ({
  type: ADD_ITEM,
  payload: text,
});

export const removeItem = (id) => ({
  type: REMOVE_ITEM,
  payload: id,
});

export const clearItems = () => ({
  type: CLEAR_ITEMS,
});
