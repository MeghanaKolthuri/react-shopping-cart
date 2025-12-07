import React from "react";
import { useParams } from "react-router-dom";
import products from "../data/products.js";
import { useCart } from "../context/CartContext.jsx";

const ProductDetailsPage = () => {
  const { id } = useParams();
  const { cartItems, updateCartFromSelection } = useCart();

  const product = products.find((p) => p.id === Number(id));

  if (!product) return <h2>Product not found</h2>;

  const isInCart = cartItems.some((item) => item.id === product.id);

  const handleAddToCart = () => {
    const newCart = isInCart
      ? cartItems
      : [...cartItems, product];
    updateCartFromSelection(newCart);
  };

  return (
    <div className="product-details">
      <img
        src={product.image}
        alt={product.name}
        style={{ width: "340px", marginBottom: "20px" }}
      />
      <h2>{product.name}</h2>
      <p>Category: {product.category}</p>
      <p>Style: {product.style}</p>
      <p>Available sizes: {product.size}</p>
      <p>Rating: {product.rating} ★</p>
      <h3>${product.price.toFixed(2)}</h3>
      <button className="btn-primary" onClick={handleAddToCart}>
        {isInCart ? "Already in Cart" : "Add to Cart"}
      </button>
    </div>
  );
};

export default ProductDetailsPage;
