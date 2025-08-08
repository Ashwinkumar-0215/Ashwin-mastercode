import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { increment, decrement, resetAll } from './store';
import './FoodOrder.css'; // <-- import CSS

const FoodOrder = () => {
  const foods = useSelector((state) => state.food.items);
  const dispatch = useDispatch();

  return (
    <div className="page-container">
      <h2 className="text-center mb-4 page-title">
        🍽 Food Ordering Portal
      </h2>

      <div className="row">
        {foods.map((food) => (
          <div key={food.id} className="col-md-4 mb-4">
            <div className="card shadow-sm">
              <img
                src={food.image}
                alt={food.name}
                className="card-img-top"
                style={{ height: '200px', objectFit: 'cover' }}
              />
              <div className="card-body text-center">
                <h5 className="card-title">{food.name}</h5>
                <div className="d-flex justify-content-center align-items-center mb-3">
                  <button
                    className="btn btn-danger btn-sm me-2"
                    onClick={() => dispatch(decrement(food.id))}
                    disabled={food.count === 0}
                  >
                    -
                  </button>
                  <span>{food.count}</span>
                  <button
                    className="btn btn-success btn-sm ms-2"
                    onClick={() => dispatch(increment(food.id))}
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-4">
        <button
          className="btn btn-secondary me-2"
          onClick={() => dispatch(resetAll())}
        >
          Reset All
        </button>
        <button
          className="btn btn-primary"
          onClick={() => {
            const order = foods.filter(f => f.count > 0);
            if (order.length === 0) {
              alert('No items selected!');
            } else {
              alert(`Order placed:\n${order.map(f => `${f.name} x ${f.count}`).join('\n')}`);
            }
          }}
        >
          Place Order
        </button>
      </div>
    </div>
  );
};

export default FoodOrder;
