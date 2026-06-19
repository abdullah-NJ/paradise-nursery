import { useDispatch, useSelector } from "react-redux";
import { addItem } from "../redux/CartSlice";
import { Link } from "react-router-dom";

const plants = [
  { id: 1, name: "Snake Plant", price: 20, img: "https://source.unsplash.com/200x200/?plant" },
  { id: 2, name: "Aloe Vera", price: 15, img: "https://source.unsplash.com/200x200/?aloe" },
  { id: 3, name: "Peace Lily", price: 25, img: "https://source.unsplash.com/200x200/?flower" },
  { id: 4, name: "Orchid", price: 30, img: "https://source.unsplash.com/200x200/?orchid" },
  { id: 5, name: "Cactus", price: 10, img: "https://source.unsplash.com/200x200/?cactus" },
  { id: 6, name: "Jade Plant", price: 18, img: "https://source.unsplash.com/200x200/?succulent" },
];

function ProductList() {
  const dispatch = useDispatch();
  const cart = useSelector(state => state.cart.cartItems);

  const totalItems = cart.reduce((a, b) => a + b.quantity, 0);

  return (
    <div>
      <nav>
        <Link to="/">Home</Link>{" "}
        <Link to="/plants">Plants</Link>{" "}
        <Link to="/cart">Cart ({totalItems})</Link>
      </nav>

      <h1>Plants</h1>

      {plants.map(p => (
        <div key={p.id}>
          <img src={p.img} width="80" />
          <h3>{p.name}</h3>
          <p>${p.price}</p>

          <button onClick={() => dispatch(addItem(p))}>
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}

export default ProductList;