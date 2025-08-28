import React from "react";
import "./CategoryBar.css";

const categories = [
  "general", "business", "technology", "sports",
  "entertainment", "science", "health"
];

function CategoryBar({ activeCategory, setCategory }) {
  return (
    <div className="category-bar">
      {categories.map(cat => (
        <button
          key={cat}
          className={
            `category-btn ${activeCategory === cat ? "active" : ""}`
          }
          onClick={() => setCategory(cat)}
        >
          {cat.charAt(0).toUpperCase() + cat.slice(1)}
        </button>
      ))}
    </div>
  );
}

export default CategoryBar;
