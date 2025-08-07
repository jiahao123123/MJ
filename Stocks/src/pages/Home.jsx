import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();
  return (
    <div className="container">
      <button className="back-btn" style={{display: 'none'}}></button>
      <h1 className="title">MJ Sushi</h1>
      <div className="button-group">
        <button className="big-btn" onClick={() => navigate('/fc')}>FC</button>
        <button className="big-btn" onClick={() => navigate('/pa')}>PA</button>
        <button className="big-btn" onClick={() => navigate('/mp')}>MP</button>
      </div>
    </div>
  );
};

export default Home;
