import { useDispatch } from "react-redux";
import { clearCart } from "../redux/cartSlice";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleOrder = () => {
    alert("Order placed");
    dispatch(clearCart());
    navigate("/");
  };

  return (
    <div className="checkout">
      <h2>Checkout</h2>
      <input placeholder="Name" />
      <input placeholder="Address" />
      <button onClick={handleOrder}>Place Order</button>
    </div>
  );
}