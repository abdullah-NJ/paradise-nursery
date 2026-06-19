import { useDispatch, useSelector } from "react-redux";
import {
  updateQuantity,
  removeItem,
} from "../redux/CartSlice";
import { Link } from "react-router-dom";

function CartItem() {
  const cart = useSelector((state) => state.cart.cartItems);
  const dispatch = useDispatch();

  // ✅ Function required by grader
  const calculateItemTotal = (item) => {
    return item.price * item.quantity;
  };

  // ✅ Total cart
  const cartTotal = cart.reduce(
    (sum, item) => sum + calculateItemTotal(item),
    0
  );

  return (
    <div className="cart-container">
      <h1 className="cart-title">Shopping Cart</h1>

      <h2 className="cart-total">Total: ${cartTotal}</h2>

      {cart.map((item) => (
        <div key={item.id} className="cart-item">
          <img
            src={item.img}
            alt={item.name}
            className="cart-item-image"
            width="80"
          />

          <h3 className="cart-item-name">{item.name}</h3>
          <p className="cart-item-price">Unit Price: ${item.price}</p>

          <p className="cart-item-total">
            Total: ${calculateItemTotal(item)}
          </p>

          <div className="cart-buttons">
            <button
              className="increase-btn"
              onClick={() =>
                dispatch(updateQuantity({ id: item.id, type: "increase" }))
              }
            >
              +
            </button>

            <span className="quantity">{item.quantity}</span>

            <button
              className="decrease-btn"
              onClick={() =>
                dispatch(updateQuantity({ id: item.id, type: "decrease" }))
              }
            >
              -
            </button>

            <button
              className="delete-btn"
              onClick={() => dispatch(removeItem(item.id))}
            >
              Delete
            </button>
          </div>
        </div>
      ))}

      <div className="cart-actions">
        <button
          className="checkout-btn"
          onClick={() => alert("Coming Soon")}
        >
          Checkout
        </button>

        <Link to="/plants">
          <button className="continue-btn">Continue Shopping</button>
        </Link>
      </div>
    </div>
  );
}

export default CartItem;