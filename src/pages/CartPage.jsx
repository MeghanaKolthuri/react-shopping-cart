import React from "react";
import { useCart } from "../context/CartContext";

const CartPage = () => {
  const {
    cartItems,
    removeFromCart,
    clearCart,
    increaseQty,
    decreaseQty,
  } = useCart();

  if (cartItems.length === 0) {
    return <h2 style={{ textAlign: "center", marginTop: "40px" }}>Your cart is empty</h2>;
  }

  return (
    <div style={{ padding: "40px" }}>
      <h2>Your Cart</h2>

      {cartItems.map((item) => {
        const price = Number(item.price);
        const qty = Number(item.qty) || 1;
        const total = price * qty;

        return (
          <div
            key={item.id}
            style={{
              display: "flex",
              alignItems: "center",
              borderBottom: "1px solid #ddd",
              padding: "20px 0",
            }}
          >
            {/* Product Image */}
            <img
              src={item.image}
              alt={item.name}
              style={{ width: "150px", marginRight: "20px" }}
            />

            {/* Product Info */}
            <div style={{ flex: 1 }}>
              <h3>{item.name}</h3>
              <p>Price: ${price.toFixed(2)}</p>

              {/* Quantity Controls */}
              <div style={{ display: "flex", alignItems: "center", marginTop: "10px" }}>
                <button
                  onClick={() => decreaseQty(item.id)}
                  disabled={qty === 1}
                  style={{
                    padding: "5px 12px",
                    cursor: qty === 1 ? "not-allowed" : "pointer",
                  }}
                >
                  -
                </button>

                <span
                  style={{
                    margin: "0 15px",
                    fontSize: "18px",
                    fontWeight: "bold",
                    minWidth: "25px",
                    textAlign: "center",
                  }}
                >
                  {qty}
                </span>

                <button
                  onClick={() => increaseQty(item.id)}
                  disabled={qty === 5}
                  style={{
                    padding: "5px 12px",
                    cursor: qty === 5 ? "not-allowed" : "pointer",
                  }}
                >
                  +
                </button>
              </div>

              {/* Total Price */}
              <p style={{ marginTop: "10px", fontWeight: "bold" }}>
                Total: ${total.toFixed(2)}
              </p>

              <button
                onClick={() => removeFromCart(item.id)}
                style={{
                  background: "black",
                  color: "white",
                  padding: "8px 15px",
                  marginTop: "10px",
                }}
              >
                Remove
              </button>
            </div>
          </div>
        );
      })}

      {/* Clear Cart */}
      <button
        onClick={clearCart}
        style={{
          marginTop: "30px",
          padding: "12px 25px",
          background: "red",
          color: "white",
          fontSize: "16px",
          cursor: "pointer",
        }}
      >
        Clear Cart
      </button>
    </div>
  );
};

export default CartPage;
