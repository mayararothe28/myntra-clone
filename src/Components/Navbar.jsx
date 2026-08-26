import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useState } from "react";

import "./Navbar.css";


function Navbar() {

  const navigate = useNavigate();

  const [search, setSearch] = useState("");


  // CART

  const cart = useSelector(
    (state) => state.shopping.cart
  );

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );


  // WISHLIST

  const wishlist = useSelector(
    (state) => state.shopping.wishlist
  );

  const wishlistCount = wishlist.length;


  // LOGIN STATUS

  const isLoggedIn =
    localStorage.getItem("isLoggedIn") === "true";


  // LOGOUT

  const handleLogout = () => {

    localStorage.removeItem("isLoggedIn");

    alert("Logout Successful");

    navigate("/");

  };


  return (
    <nav className="navbar">


      {/* LOGO */}

      <Link
        to="/home"
        className="logo"
      >
        myntra
      </Link>


      {/* MENU */}

      <div className="nav-links">

        <Link to="/products?category=men">
          MEN
        </Link>

        <Link to="/products?category=women">
          WOMEN
        </Link>

        <Link to="/products?category=kids">
          KIDS
        </Link>

        <Link to="/products?category=beauty">
          BEAUTY
        </Link>

        <Link to="/products?category=home">
          HOME
        </Link>

      </div>


      {/* SEARCH */}

      <div className="search-box">

        <span>
          🔍
        </span>

        <input
          type="text"
          placeholder="Search for products, brands and more"
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          onKeyDown={(e) => {

            if (
              e.key === "Enter" &&
              search.trim()
            ) {

              navigate(
                `/products?search=${encodeURIComponent(
                  search.trim()
                )}`
              );

              setSearch("");

            }

          }}
        />

      </div>


      {/* RIGHT SIDE */}

      <div className="nav-actions">


        {/* PROFILE */}

        {isLoggedIn ? (

          <button
            type="button"
            className="nav-profile-button"
            onClick={handleLogout}
          >
            👤
            <span>
              Logout
            </span>
          </button>

        ) : (

          <Link to="/">
            👤
            <span>
              Login
            </span>
          </Link>

        )}


        {/* WISHLIST */}

        <Link to="/wishlist">

          ❤️

          <span>
            Wishlist{" "}
            {wishlistCount > 0 &&
              `(${wishlistCount})`}
          </span>

        </Link>


        {/* BAG */}

        <Link to="/cart">

          🛍️

          <span>
            Bag{" "}
            {cartCount > 0 &&
              `(${cartCount})`}
          </span>

        </Link>


      </div>


    </nav>
  );
}


export default Navbar;