import React, { useState } from "react";
import SidebarFilters from "../components/SidebarFilters.jsx";
import SearchBar from "../components/SearchBar.jsx";
import ProductGrid from "../components/ProductGrid.jsx";
import products from "../data/products.js";

const ProductsPage = () => {
  const [searchText, setSearchText] = useState("");
  const [sortOption, setSortOption] = useState("");

  // filter
  const filtered = products.filter((item) => {
    const t = searchText.toLowerCase();
    return (
      item.name.toLowerCase().includes(t) ||
      item.category.toLowerCase().includes(t) ||
      item.style?.toLowerCase().includes(t)
    );
  });

  // sort
  const sorted = [...filtered];
  if (sortOption === "low-high") {
    sorted.sort((a, b) => a.price - b.price);
  } else if (sortOption === "high-low") {
    sorted.sort((a, b) => b.price - a.price);
  } else if (sortOption === "rating") {
    sorted.sort((a, b) => b.rating - a.rating);
  }

  return (
    <div className="products-page">
      <SidebarFilters />
      <section className="products-section">
        <div className="products-header-row">
          <h2>Women&apos;s Pants</h2>
          <span className="products-count">{sorted.length} products</span>
        </div>

        <SearchBar
          searchText={searchText}
          onSearchChange={setSearchText}
          sortOption={sortOption}
          onSortChange={setSortOption}
        />

        <ProductGrid products={sorted} />
      </section>
    </div>
  );
};

export default ProductsPage;
