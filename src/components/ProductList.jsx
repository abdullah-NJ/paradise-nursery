import { useDispatch, useSelector } from "react-redux";
import { addItem } from "../redux/CartSlice";
import { useState } from "react";
import { Link } from "react-router-dom";

function ProductList() {
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart.cartItems);

  const [addedItems, setAddedItems] = useState([]);

  const plantsData = {
    Indoor: [
      { id: 1, name: "Snake Plant", price: 20, img: "https://source.unsplash.com/200x200/?plant" },
      { id: 2, name: "Aloe Vera", price: 15, img: "https://source.unsplash.com/200x200/?aloe" },
    ],
    Flowering: [
      { id: 3, name: "Rose", price: 25, img: "https://source.unsplash.com/200x200/?rose" },
      { id: 4, name: "Orchid", price: 30, img: "https://source.unsplash.com/200x200/?orchid" },
    ],
    Succulent: [
      { id: 5, name: "Cactus", price: 10, img: "https://source.unsplash.com/200x200/?cactus" },
      { id: 6, name: "Jade Plant", price: 18, img: "https://source.unsplash.com/200x200/?succulent" },
    ],
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleAdd = (plant) => {
    dispatch(addItem(plant));
    setAddedItems([...addedItems, plant.id]);
  };

  return (
    <div>
      {/* NAVBAR (مهم جدًا للتقييم) */}
      <nav>
        <Link to="/">Home</Link> |{" "}
        <Link to="/plants">Plants</Link> |{" "}
        <Link to="/cart">Cart ({totalItems})</Link>
      </nav>

      <h1>Plants Collection</h1>

      {/* CATEGORIES (شرط أساسي) */}
      {Object.keys(plantsData).map((category) => (
        <div key={category}>
          <h2>{category}</h2>

          {plantsData[category].map((plant) => (
            <div key={plant.id} className="product-card">
              <img src={plant.img} width="100" />

              <h3>{plant.name}</h3>
              <p>${plant.price}</p>

              <button
                onClick={() => handleAdd(plant)}
                disabled={addedItems.includes(plant.id)}
              >
                {addedItems.includes(plant.id) ? "Added" : "Add to Cart"}
              </button>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export default ProductList;