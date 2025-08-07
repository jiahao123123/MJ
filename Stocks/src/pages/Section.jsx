import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import './Section.css';

const Section = () => {
  const navigate = useNavigate();
  const { section } = useParams();
  return (
    <div className="container">
      <button className="back-btn" onClick={() => navigate(-1)}>Back</button>
      <h1 className="title">{section.toUpperCase()}</h1>
      <div className="button-group">
        <button className="big-btn" onClick={() => navigate(`/${section}/kitchen`)}>Kitchen</button>
        <button className="big-btn" onClick={() => navigate(`/${section}/sushi`)}>Sushi</button>
        <button className="big-btn" onClick={() => navigate(`/${section}/server`)}>Server</button>
      </div>
    </div>
  );
};

export default Section;
