
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

import './index.css';
import App from './App';
import Header from './shared/layouts/header/header';
import Footer from './shared/layouts/footer/footer';

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);

root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Header />
      <div className="app">
        <App />
      </div>
      <Footer />
    </BrowserRouter>
  </React.StrictMode>
);
