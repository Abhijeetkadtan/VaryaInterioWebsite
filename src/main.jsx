// import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
// import 'bootstrap/dist/css/bootstrap.min.css';

// import './index.css'
// import App from './App.jsx'

// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     <App />
//   </StrictMode>,
// )

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css';

import './index.css';
import App from './App.jsx';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ProductPage from './components/ProductPage.jsx';
import NewArrivalsPage from './components/NewArrivalsPage.jsx';
import AllProducts from './components/AllProducts.jsx';
import CategoryPage from './components/CategoryPage.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<App />} />
        <Route path='/product/:id' element={<ProductPage />} />
        <Route path="/products" element={<AllProducts />} />
        <Route path="/category/:cat" element={<CategoryPage />} />

        <Route path="/new-arrivals" element={<NewArrivalsPage />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
