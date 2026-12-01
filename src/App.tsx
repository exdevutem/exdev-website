import React from 'react';
import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/home/home'
import About from './pages/about/about'
import Apply from './pages/apply/apply';
import Events from './pages/events/events';
import Catalog from './pages/catalog/catalog';
function App() {
  return (
    <Router>
      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/apply" element={<Apply />} />
        <Route path="/projects" element={<Catalog key="projects" kind="projects" />} />
        <Route path="/members" element={<Catalog key="members" kind="members" />} />
        <Route path="/events" element={<Events />} />

        <Route path="*" element={<h1>404 - Página no encontrada</h1>} />
      </Routes>
    </Router>
  );
}

export default App;
