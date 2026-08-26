import { Link } from "react-router-dom";

import "./Footer.css";

function Footer() {

  return (
    <footer className="footer">

      <div className="footer-container">

        {/* ONLINE SHOPPING */}

        <div className="footer-column">

          <h3>
            ONLINE SHOPPING
          </h3>

          <Link to="/products?category=men">
            Men
          </Link>

          <Link to="/products?category=women">
            Women
          </Link>

          <Link to="/products?category=kids">
            Kids
          </Link>

          <Link to="/products?category=beauty">
            Beauty
          </Link>

          <Link to="/products">
            All Products
          </Link>

        </div>


        {/* CUSTOMER POLICIES */}

        <div className="footer-column">

          <h3>
            CUSTOMER POLICIES
          </h3>

          <Link to="/contact">
            Contact Us
          </Link>

          <Link to="/faq">
            FAQ
          </Link>

          <Link to="/terms">
            Terms Of Use
          </Link>

          <Link to="/privacy">
            Privacy Policy
          </Link>

          <Link to="/shipping">
            Shipping
          </Link>

        </div>


        {/* USEFUL LINKS */}

        <div className="footer-column">

          <h3>
            USEFUL LINKS
          </h3>

          <Link to="/home">
            Home
          </Link>

          <Link to="/products">
            Products
          </Link>

          <Link to="/wishlist">
            Wishlist
          </Link>

          <Link to="/cart">
            My Bag
          </Link>

          <Link to="/login">
            Login
          </Link>

        </div>


        {/* EXPERIENCE */}

        <div className="footer-column footer-experience">

          <h3>
            EXPERIENCE MYNTRA APP
          </h3>

          <p>
            Shop faster and easier with our mobile app.
          </p>

          <div className="app-buttons">

            <button>
              Google Play
            </button>

            <button>
              App Store
            </button>

          </div>

        </div>

      </div>


      {/* BOTTOM */}

      <div className="footer-bottom">

        <p>
          © 2026 Myntra Clone. All Rights Reserved.
        </p>

        <p>
          Made with ❤️ using React
        </p>

      </div>

    </footer>
  );
}

export default Footer;