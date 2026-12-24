import { Link, NavLink } from "react-router-dom";

import { useCart } from "../context/useCart.js";

function Navbar() {
  const { cartCount } = useCart();

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="logo">
          Shop<span>Easy.</span>
        </Link>

        <div className="nav-links">
          <NavLink to="/" end>
            Products
          </NavLink>

          <NavLink to="/cart" className="cart-link">
            Cart
            <span className="cart-badge">
              {cartCount}
            </span>
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;