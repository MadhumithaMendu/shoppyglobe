import { useDispatch } from "react-redux";
import {
  removeFromCart,
  increaseQty,
  decreaseQty,
} from "../redux/cartSlice";

export default function CartItem({ item }) {
  const dispatch = useDispatch();

  return (
    <div className="cart-item">
      <h4>{item.title}</h4>
      <p>Qty: {item.quantity}</p>

      <button onClick={() => dispatch(increaseQty(item.id))}>+</button>
      <button onClick={() => dispatch(decreaseQty(item.id))}>-</button>

      <button onClick={() => dispatch(removeFromCart(item.id))}>
        Remove
      </button>
    </div>
  );
}