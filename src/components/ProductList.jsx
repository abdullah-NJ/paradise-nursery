import Navbar from "./Navbar";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/CartSlice";
import { useState } from "react";

const plants = [
  { id: 1, name: "Snake Plant", price: 20, image: "🌿", category: "Indoor" },
  { id: 2, name: "Aloe Vera", price: 15, image: "🪴", category: "Indoor" },
  { id: 3, name: "Peace Lily", price: 25, image: "🌸", category: "Flowering" },
  { id: 4, name: "Orchid", price: 30, image: "🌺", category: "Flowering" },
  { id: 5, name: "Cactus", price: 10, image: "🌵", category: "Succulent" },
  { id: 6, name: "Jade Plant", price: 18, image: "🍀", category: "Succulent" },
];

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
      <h1>Plants</h1>

      {plants.map((plant) => (
        <div key={plant.id}>
          <h2>{plant.image}</h2>
          <h3>{plant.name}</h3>
          <p>Category: {plant.category}</p>
          <p>${plant.price}</p>

          <button
            disabled={added.includes(plant.id)}
            onClick={() => handleAdd(plant)}
          >
            {added.includes(plant.id) ? "Added" : "Add to Cart"}
          </button>
        </div>
      ))}
    </>
  );
}

export default ProductList;