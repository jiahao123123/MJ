import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import './Detail.css';

// Example item data with realistic names and prices for 4 stores
const storeNames = ['Sushi World', 'Kitchen Pro', 'Server Hub', 'Market Fresh'];
const itemData = [
  { name: 'Salmon Roll', prices: [12.99, 13.99, 14.99, 11.99] },
  { name: 'Tuna Sashimi', prices: [15.99, 16.99, 18.99, 14.99] },
  { name: 'Miso Soup', prices: [3.99, 4.49, 4.99, 3.49] },
  { name: 'Tempura Shrimp', prices: [9.99, 10.99, 12.49, 8.99] },
  { name: 'California Roll', prices: [8.99, 9.49, 10.99, 7.99] },
  { name: 'Edamame', prices: [4.99, 5.49, 5.99, 4.49] },
  { name: 'Chicken Teriyaki', prices: [13.99, 14.99, 15.99, 12.99] },
  { name: 'Beef Udon', prices: [11.99, 12.99, 13.99, 10.99] },
  { name: 'Seaweed Salad', prices: [5.99, 6.49, 7.49, 5.49] },
  { name: 'Gyoza', prices: [6.99, 7.49, 8.49, 6.49] }
];

const Detail = () => {
  const navigate = useNavigate();
  const { section, detail } = useParams();
  return (
    <div className="container">
      <button className="back-btn" onClick={() => navigate(-1)}>Back</button>
      <h1 className="title">{section.toUpperCase()} {detail.charAt(0).toUpperCase() + detail.slice(1)}</h1>
      <div className="item-list">
        <div className="item-row header">
          <span className="item-num">#</span>
          <span className="item-name">Item Name</span>
          {storeNames.map(store => (
            <span className="item-price" key={store}>{store}</span>
          ))}
          <span className="item-action"></span>
        </div>
        {itemData.map((item, idx) => (
          <div className="item-row" key={idx}>
            <span className="item-num">{idx + 1}</span>
            <span className="item-name">{item.name}</span>
            {item.prices.map((price, sidx) => (
              <span className="item-price" key={sidx}>${price.toFixed(2)}</span>
            ))}
            <span className="item-action"><button>Action</button></span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Detail;
