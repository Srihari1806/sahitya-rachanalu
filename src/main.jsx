import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import { HouseProvider } from './context/HouseContext.jsx';
import './styles/global.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HouseProvider>
      <App />
    </HouseProvider>
  </React.StrictMode>
);
