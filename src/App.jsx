import "./App.css";

import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import ProductsPage from "./pages/ProductsPage.jsx";
import CartPage from "./pages/CartPage.jsx";
import ProductDetailsPage from "./pages/ProductDetailsPage.jsx";

function App() {
  return (
    <div className="app-container">
      <Header />
      <main className="main-layout">
        <Routes>
          {/* default -> /shop */}
          <Route path="/" element={<Navigate to="/shop" replace />} />
          <Route path="/shop" element={<ProductsPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/product/:id" element={<ProductDetailsPage />} />
          <Route path="*" element={<Navigate to="/shop" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
