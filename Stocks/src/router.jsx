import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Section from './pages/Section';
import Detail from './pages/Detail';

const AppRouter = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path=":section" element={<Section />} />
      <Route path=":section/:detail" element={<Detail />} />
    </Routes>
  </BrowserRouter>
);

export default AppRouter;
