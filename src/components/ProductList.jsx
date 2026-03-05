import React from "react";
import ProductCard from "./ProductCard.jsx";

function ProductList() {

  const products = [
    {
      id: 1,
      name: "iPhone 15",
      price: 79999,
      image: "iphone.jpg",
      description: "Latest Apple smartphone with A16 chip"
    },
    {
      id: 2,
      name: "Samsung Galaxy S23",
      price: 69999,
      image: "SamsungGalaxyS23.jpg",
      description: "Flagship Android phone with powerful camera"
    },
    {
      id: 3,
      name: "Sony Headphones",
      price: 19999,
      image: "sony.jpg",
      description: "Noise cancelling wireless headphones"
    }
  ];

  return (
    <div className="product-container">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          name={product.name}
          price={product.price}
          image={product.image}
          description={product.description}
        />
      ))}
    </div>
  );
}

export default ProductList;