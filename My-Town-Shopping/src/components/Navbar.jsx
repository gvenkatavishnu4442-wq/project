import { NavLink } from "react-router-dom";
import "./navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" className="nav-link">
        Home
      </NavLink>

      <NavLink to="/products" className="nav-link">
        Products
      </NavLink>

      <NavLink to="/login" className="nav-link">
        Login
      </NavLink>

      <NavLink to="/register" className="nav-link">
        Register
      </NavLink>

      <NavLink to="/orders" className="nav-link">
        Orders
      </NavLink>

      <NavLink to="/shop-dashboard" className="nav-link">
        Dashboard
      </NavLink>
    </nav>
  );
}

export default Navbar;