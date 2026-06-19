import Navbar from "./Navbar";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/CartSlice";
import { useState } from "react";

const categories = {
  Indoor: [
    { id: 1, name: "Snake Plant", price: 20 },
    { id: 2, name: "Aloe Vera", price: 15 },
  ],
  Flowering: [
    { id: 3, name: "Peace Lily", price: 25 },
    { id: 4, name: "Orchid", price: 30 },
  ],
  Succulent: [
    { id: 5, name: "Cactus", price: 10 },
    { id: 6, name: "Jade Plant", price: 18 },
  ],
};

function ProductList() {
  const dispatch = useDispatch();
  const [added, setAdded] = useState([]);

  const handleAdd = (plant) => {
    dispatch(addToCart(plant));
    setAdded([...added, plant.id]);
  };

  return (
    <>
      <Navbar />

      <h1>Plants Collection</h1>

      {Object.keys(categories).map((category) => (
        <div key={category}>
          <h2>{category}</h2>

          {categories[category].map((plant) => (
            <div key={plant.id} className="product-card">
              <h3>{plant.name}</h3>
              <p>Price: ${plant.price}</p>

              <button
                onClick={() => handleAdd(plant)}
                disabled={added.includes(plant.id)}
              >
                {added.includes(plant.id) ? "Added" : "Add to Cart"}
              </button>
            </div>
          ))}
        </div>
      ))}
    </>
  );
}

export default ProductList;