import { useSelector } from "react-redux";
import CartItem from "./CartItem";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const items = useSelector(state => state.cart.items);
  const navigate = useNavigate();

  return (
    <div className="cart">
      <h2>Your Cart</h2>

      {items.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        items.map(item => (
          <CartItem key={item.id} item={item} />
        ))
      )}

      {/* 🔥 Buttons */}
      <div style={{ marginTop: "20px" }}>
        <button onClick={() => navigate("/")}>
          Continue Shopping
        </button>

        {items.length > 0 && (
          <button
            style={{ marginLeft: "10px" }}
            onClick={() => navigate("/checkout")}
          >
            Go to Checkout
          </button>
        )}
      </div>
    </div>
  );
}