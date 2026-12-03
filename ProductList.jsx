
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addItem } from "./CartSlice";

const products = [
  // Air Purifying Plants
  { id: 1, name: "Snake Plant", category: "Air Purifying", price: 18, image: "https://images.unsplash.com/photo-1593482892290-f54927ae2b7b?w=700" },
  { id: 2, name: "Peace Lily", category: "Air Purifying", price: 22, image: "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?w=700" },
  { id: 3, name: "Spider Plant", category: "Air Purifying", price: 16, image: "https://images.unsplash.com/photo-1572688484438-313a6e50c333?w=700" },
  { id: 4, name: "Aloe Vera", category: "Air Purifying", price: 14, image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=700" },
  { id: 5, name: "Rubber Plant", category: "Air Purifying", price: 25, image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=700" },
  { id: 6, name: "Areca Palm", category: "Air Purifying", price: 30, image: "https://images.unsplash.com/photo-1512428813834-c702c7702b78?w=700" },

  // Tropical Plants
  { id: 7, name: "Monstera Deliciosa", category: "Tropical", price: 28, image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=700" },
  { id: 8, name: "Calathea", category: "Tropical", price: 24, image: "https://images.unsplash.com/photo-1597055181300-a8a3b8a8e8e7?w=700" },
  { id: 9, name: "Bird of Paradise", category: "Tropical", price: 35, image: "https://images.unsplash.com/photo-1597055181449-1a5c7e8f3a6d?w=700" },
  { id: 10, name: "Philodendron", category: "Tropical", price: 20, image: "https://images.unsplash.com/photo-1616690248410-7a9c7b7a8b8a?w=700" },
  { id: 11, name: "Fiddle Leaf Fig", category: "Tropical", price: 32, image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=700" },
  { id: 12, name: "Chinese Evergreen", category: "Tropical", price: 21, image: "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?w=700" },

  // Flowering Plants
  { id: 13, name: "Anthurium", category: "Flowering", price: 26, image: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=700" },
  { id: 14, name: "Orchid", category: "Flowering", price: 29, image: "https://images.unsplash.com/photo-1566907225472-514a2a8e9c5c?w=700" },
  { id: 15, name: "African Violet", category: "Flowering", price: 15, image: "https://images.unsplash.com/photo-1462275646964-a0e3386b89fa?w=700" },
  { id: 16, name: "Hibiscus", category: "Flowering", price: 19, image: "https://images.unsplash.com/photo-1508610048659-a06b669e3321?w=700" },
  { id: 17, name: "Jasmine", category: "Flowering", price: 17, image: "https://images.unsplash.com/photo-1494972308805-463bc619d34e?w=700" },
  { id: 18, name: "Bougainvillea", category: "Flowering", price: 23, image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=700" }
];

export default function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const [addedToCart, setAddedToCart] = useState({});

  const cartQuantity = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
    setAddedToCart((previous) => ({
      ...previous,
      [plant.id]: true
    }));
  };

  const categories = [...new Set(products.map((plant) => plant.category))];

  return (
    <section className="section" id="products">
      <nav className="navbar">
        <a className="brand" href="#home">Paradise Nursery 🌿</a>

        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#products">Plants</a></li>
          <li>
            <a href="#cart">
              🛒 Cart <span className="cart-count">{cartQuantity}</span>
            </a>
          </li>
        </ul>
      </nav>

      <p className="eyebrow">Our collection</p>
      <h2>Find Your Perfect Plant</h2>

      {categories.map((category) => {
        const categoryPlants = products.filter(
          (plant) => plant.category === category
        );

        return (
          <div className="plant-category" key={category}>
            <h2 className="category-heading">{category} Plants</h2>

            <div className="product-grid">
              {categoryPlants.map((plant) => (
                <article className="product-card" key={plant.id}>
                  <img src={plant.image} alt={plant.name} />

                  <div className="product-info">
                    <span className="category">{plant.category}</span>
                    <h3>{plant.name}</h3>

                    <div className="product-bottom">
                      <strong>${plant.price.toFixed(2)}</strong>

                      <button
                        onClick={() => handleAddToCart(plant)}
                        disabled={!!addedToCart[plant.id]}
                      >
                        {addedToCart[plant.id] ? "Added ✓" : "Add to Cart"}
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        );
      })}
    </section>
  );
}
