// PlantCard.jsx
// Displays one plant's image, name, and price.
// The "In Stock / Out of Stock" button toggles inStock in LOCAL state only
// — no PATCH request is made (non-persisting behaviour as per requirements).

import React from "react";

function PlantCard({ plant, onUpdatePlant }) {
  const { 
    name, 
    image,
    price,
    inStock = true, // default to true if inStock is missing
  } = plant;

  function handleStockToggle() {
    onUpdatePlant({
       ...plant, 
       inStock: !(plant.inStock ?? true) // default to true if inStock is missing
                  });
  }
  return (
  <li className="card" data-testid="plant-item">
    <img src={image} alt={name} />
    <h4>{name}</h4>
    <p>Price: {price}</p>

    <button
      onClick={handleStockToggle}
      className={inStock ? "primary" : "warn"}
    >
      {inStock ? "In Stock" : "Out of Stock"}
    </button>
  </li>
  );
}

export default PlantCard;