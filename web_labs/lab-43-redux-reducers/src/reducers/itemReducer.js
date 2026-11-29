
import {
  ADD_ITEM,
  REMOVE_ITEM,
  CLEAR_ITEMS,
} from '../actions/itemActions';

const initialState = [];

const itemReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_ITEM:
      return [
        ...state,
        {
          id: Date.now(),
          text: action.payload,
        },
      ];

    case REMOVE_ITEM:
      return state.filter(
        (item) => item.id !== action.payload
      );

    case CLEAR_ITEMS:
      return [];

    default:
      return state;
  }
};

export default itemReducer;
