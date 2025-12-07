import React from "react";

const SearchBar = ({ searchText, onSearchChange }) => {
  return (
    <input
      type="text"
      placeholder="Search product... (e.g., pant)"
      value={searchText}
      onChange={(e) => onSearchChange(e.target.value)}
      style={{
        width: "60%",
        padding: "10px",
        marginBottom: "20px",
        border: "1px solid #ccc",
        borderRadius: "4px",
        fontSize: "16px",
      }}
    />
  );
};

export default SearchBar;
