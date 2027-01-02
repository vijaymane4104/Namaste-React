import { useState } from "react";
import { LOGO_URL } from "../utilis/constants";
import { Link } from "react-router";

const Header = () => {
  const [btnNamereact, setBtnReact] = useState("Login");
  return (
    <div className="header">
      <div className="logo-container">
        <img className="logo" src={LOGO_URL}></img>
      </div>
      <div className="nav-items">
        <ul>
          <li>
            {" "}
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/about">About Us</Link>
          </li>
          <li>
            <Link to="/contact">Contact Us</Link>
          </li>
          <li>Cart</li>
          <button
            className="login"
            onClick={() => {
              btnNamereact == "Login"
                ? setBtnReact("Logout")
                : setBtnReact("Login");
            }}
          >
            {btnNamereact}
          </button>
        </ul>
      </div>
    </div>
  );
};

export default Header;
