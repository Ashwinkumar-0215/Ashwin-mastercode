import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './apicallactive_site';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Provider } from 'react-redux';
import store from './store';
import FoodOrder from './FoodOrder';
import { useSelector, useDispatch } from 'react-redux';
import { increment, decrement, resetAll } from './store';



const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <Provider store={store}>
    <FoodOrder />
  </Provider>
);

