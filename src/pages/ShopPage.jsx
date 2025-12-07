import React, { useState } from "react";
import products from "../data/products";
import ProductCards from "../components/ProductCards";
import SearchBar from "../components/SearchBar";

const ShopPage = () => {
  const [searchText, setSearchText] = useState("");

  // FILTER PRODUCTS
  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(searchText.toLowerCase()) ||
    p.category.toLowerCase().includes(searchText.toLowerCase()) ||
    p.style.toLowerCase().includes(searchText.toLowerCase()) ||
    p.name.replace(/ /g, "").toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <div style={{ padding: "20px" }}>
      <h2>Women's Pants</h2>

      <SearchBar searchText={searchText} onSearchChange={setSearchText} />

      {/* Show Products */}
      <ProductCards products={filteredProducts} />
    </div>
  );
};

export default ShopPage;
