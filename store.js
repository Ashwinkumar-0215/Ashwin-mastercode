// store.js
import { configureStore, createSlice } from '@reduxjs/toolkit';

const initialFoods = [
  { id: 1, name: 'Pizza', image: '/images/pizza.jpg', count: 0 },
  { id: 2, name: 'Burger', image: '/images/burger.jpg', count: 0 },
  { id: 3, name: 'Pasta', image: '/images/pasta.jpg', count: 0 },
  { id: 4, name: 'French Fries', image: '/images/fries.jpg', count: 0 },
  { id: 5, name: 'Ice Cream', image: '/images/icecream.jpg', count: 0 },
  { id: 6, name: 'Sandwich', image: '/images/sandwich.jpg', count: 0 },
  { id: 7, name: 'Sushi', image: '/images/sushi.jpg', count: 0 },
  { id: 8, name: 'Taco', image: '/images/taco.jpg', count: 0 },
  { id: 9, name: 'Donut', image: '/images/donut.jpg', count: 0 },
  { id: 10, name: 'Steak', image: '/images/steak.jpg', count: 0 },
  { id: 11, name: 'Salad', image: '/images/salad.jpg', count: 0 },
  { id: 12, name: 'Noodles', image: '/images/noodles.jpg', count: 0 },
  { id: 13, name: 'Hot Dog', image: '/images/hotdog.jpg', count: 0 },
  { id: 14, name: 'Muffin', image: '/images/muffin.jpg', count: 0 },
  { id: 15, name: 'Coffee', image: '/images/coffee.jpg', count: 0 },
];

const foodSlice = createSlice({
  name: 'food',
  initialState: { items: initialFoods },
  reducers: {
    increment: (state, action) => {
      const food = state.items.find(item => item.id === action.payload);
      if (food) food.count += 1;
    },
    decrement: (state, action) => {
      const food = state.items.find(item => item.id === action.payload);
      if (food && food.count > 0) food.count -= 1;
    },
    resetAll: (state) => {
      state.items.forEach(item => (item.count = 0));
    }
  }
});

export const { increment, decrement, resetAll } = foodSlice.actions;

const store = configureStore({
  reducer: {
    food: foodSlice.reducer
  }
});

export default store;
