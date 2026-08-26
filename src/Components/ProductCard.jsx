import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";

import {
  addToCart,
  addToWishlist,
} from "../Redux/CartSlice";

import "./ProductCard.css";

function ProductCard({ product }) {

  const dispatch = useDispatch();

  const handleAddToCart = (e) => {

    e.preventDefault();
    e.stopPropagation();

    dispatch(addToCart(product));

    alert("Product Added To Bag");
  };


  const handleWishlist = (e) => {

    e.preventDefault();
    e.stopPropagation();

    dispatch(addToWishlist(product));

    alert("Added To Wishlist");
  };


  return (
    <div className="product-card">

      <Link to={`/product/${product.id}`}>

        <img
          src={product.thumbnail}
          alt={product.title}
        />

      </Link>


      <div className="product-info">

        <h3>
          {product.title}
        </h3>

        <p>
          {product.brand || "Fashion Brand"}
        </p>


        <strong>
          ₹{Math.round(product.price * 83)}
        </strong>


        <div className="product-buttons">

          <button
            type="button"
            onClick={handleAddToCart}
          >
            ADD TO BAG
          </button>


          <button
            type="button"
            onClick={handleWishlist}
          >
            ❤️
          </button>

        </div>

      </div>

    </div>
  );
}

export default ProductCard;