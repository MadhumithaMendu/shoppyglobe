import { Link } from "react-router-dom";

export default function Header() {
  return (
    <div className="header">
      <div className="logo">ShoppyGlobe</div>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/cart">Cart</Link>
        <Link to="/checkout">Checkout</Link>
      </div>
    </div>
  );
}