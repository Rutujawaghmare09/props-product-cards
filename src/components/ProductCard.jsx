import React from "react";


function ProductCard({ name, price, image, description }) {

  // Input Validation
  if (!name || !price) {
    return <p>Invalid Product Data</p>;
  }

  return (
    <div className="card">
      <img src={image} alt={name} className="product-img" />

      <h2>{name}</h2>

      <p className="description">{description}</p>

      <h3 className="price">₹{price}</h3>

      <button>Add to Cart</button>
    </div>
  );
}

export default ProductCard;