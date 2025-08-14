import React from "react";
import "./ProductCard.css";

export default function ProductCard({ image, name, price, description }) {
  const handleBuy = () => {
    console.log(`You clicked Buy Now for: ${name}`);
  };

  return (
    <div className="product-card">
      <img src={image} alt={name} className="product-image" />
      <h3 className="product-name">{name}</h3>
      <p className="product-price">₱{price}</p>
      <p className="product-desc">{description}</p>
      <button className="buy-btn" onClick={handleBuy}>
        Buy Now
      </button>
    </div>
  );
}
