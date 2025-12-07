import React from "react";

function ProductCards({ products, addToCart, searchText }) {
  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <div className="cards-grid">
      {filtered.map((product) => (
        <div key={product.id} className="product-card">
          {product.onSale && <span className="badge-sale">SALE</span>}
          <img src={product.image} alt={product.name} />
          <div className="product-info">
            <p className="product-name">{product.name}</p>
            <p className="product-price">${product.price.toFixed(2)}</p>
            <p className="product-rating">★ {product.rating}</p>
            <button onClick={() => addToCart(product)}>Add to cart</button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ProductCards;
