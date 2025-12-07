import React from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

const ProductGrid = ({ products }) => {
  const navigate = useNavigate();
  const { cartItems, addToCart } = useCart();

  const handleNavigate = (id) => {
    navigate(`/product/${id}`);
  };

  return (
    <div className="product-grid">
      {products.map((p) => {
        const alreadyInCart = cartItems.some((item) => item.id === p.id);

        return (
          <div key={p.id} className="product-card">
            <div onClick={() => handleNavigate(p.id)}>
              <img src={p.image} alt={p.name} />
            </div>

            <div className="product-card-body">
              <div className="product-name">{p.name}</div>
              <div className="product-price">${p.price.toFixed(2)}</div>
              <div className="product-rating">{p.rating} ★</div>

              <button
                disabled={alreadyInCart}
                onClick={() => addToCart(p)}
                style={{
                  backgroundColor: alreadyInCart ? "#aaa" : "#000",
                  cursor: alreadyInCart ? "not-allowed" : "pointer",
                }}
              >
                {alreadyInCart ? "In Cart" : "Add to cart"}
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ProductGrid;
