
import React from 'react';
import './App.css';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/home/home';
import AboutPage from './pages/about/AboutPage';
import Apply from './pages/apply/apply';
import Projects from './pages/projects/projects';
import Events from './pages/events/events';
<<<<<<< Updated upstream
=======
import Catalog from './pages/catalog/catalog';

>>>>>>> Stashed changes
function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/apply" element={<Apply />} />
      <Route path="/projects" element={<Catalog key="projects" kind="projects" />} />
      <Route path="/members" element={<Catalog key="members" kind="members" />} />
      <Route path="/events" element={<Events />} />

<<<<<<< Updated upstream
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/apply" element={<Apply />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/events" element={<Events />} />

        <Route path="*" element={<h1>404 - Página no encontrada</h1>} />
      </Routes>
    </Router>
=======
      <Route path="*" element={<h1>404 - Página no encontrada</h1>} />
    </Routes>
>>>>>>> Stashed changes
  );
}

export default App;
