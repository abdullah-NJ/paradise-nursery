import { useDispatch, useSelector } from "react-redux";
import { updateQuantity, removeItem } from "../redux/CartSlice";
import { Link } from "react-router-dom";

function CartItem() {
  const cart = useSelector(state => state.cart.cartItems);
  const dispatch = useDispatch();

  const total = cart.reduce((a, b) => a + b.price * b.quantity, 0);

  return (
    <div>
      <h1>Cart</h1>
      <h2>Total: ${total}</h2>

      {cart.map(item => (
        <div key={item.id}>
          <h3>{item.name}</h3>
          <p>${item.price}</p>
          <p>Total: ${item.price * item.quantity}</p>

          <button onClick={() =>
            dispatch(updateQuantity({ id: item.id, type: "increase" }))
          }>+</button>

          <span>{item.quantity}</span>

          <button onClick={() =>
            dispatch(updateQuantity({ id: item.id, type: "decrease" }))
          }>-</button>

          <button onClick={() => dispatch(removeItem(item.id))}>
            Delete
          </button>
        </div>
      ))}

      <button onClick={() => alert("Coming Soon")}>
        Checkout
      </button>

      <Link to="/plants">
        <button>Continue Shopping</button>
      </Link>
    </div>
  );
}

export default CartItem;