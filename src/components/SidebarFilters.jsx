import React from "react";

const SidebarFilters = () => {
  return (
    <aside className="sidebar">
      <h3>Women</h3>

      <div className="sidebar-section">
        <strong>Apparel&apos;s</strong>
        <ul>
          <li>Pants</li>
          <li>Tops</li>
          <li>Shorts</li>
        </ul>
      </div>

      <div className="sidebar-section">
        <strong>Accessories</strong>
        <ul>
          <li>Bags</li>
          <li>Jewelry</li>
        </ul>
      </div>

      <div className="sidebar-section">
        <strong>Styles</strong>
        <ul>
          <li>Relaxed</li>
          <li>Boho</li>
          <li>Casual</li>
          <li>Urban</li>
        </ul>
      </div>
    </aside>
  );
};

export default SidebarFilters;
