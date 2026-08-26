import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";

import {
  removeFromWishlist,
  addToCart,
} from "../Redux/CartSlice";

import Navbar from "../Components/Navbar";

import "./Wishlist.css";


function Wishlist() {

  const dispatch = useDispatch();


  const wishlist = useSelector(
    (state) => state.shopping.wishlist
  );


  // REMOVE FROM WISHLIST

  const handleRemove = (id) => {

    dispatch(removeFromWishlist(id));

  };


  // ADD WISHLIST PRODUCT TO CART

  const handleAddToCart = (product) => {

    const cartProduct = {
      ...product,
      selectedSize: "M",
    };

    dispatch(addToCart(cartProduct));

    alert("Added To Bag");

  };


  return (
    <>
      <Navbar />


      <main className="wishlist-page">


        <h1>
          My Wishlist
        </h1>


        {wishlist.length === 0 ? (

          <div className="empty-wishlist">

            <h2>
              Your Wishlist is Empty
            </h2>

            <p>
              Save your favourite products here.
            </p>

            <Link to="/products">
              CONTINUE SHOPPING
            </Link>

          </div>

        ) : (

          <>

            <p className="wishlist-count">
              {wishlist.length} Items
            </p>


            <div className="wishlist-grid">


              {wishlist.map((product) => (

                <div
                  className="wishlist-card"
                  key={product.id}
                >


                  {/* PRODUCT IMAGE */}

                  <Link
                    to={`/product/${product.id}`}
                  >

                    <img
                      src={product.thumbnail}
                      alt={product.title}
                    />

                  </Link>


                  {/* PRODUCT DETAILS */}

                  <div className="wishlist-info">


                    <h3>
                      {product.title}
                    </h3>


                    <p>
                      {product.brand || "Fashion Brand"}
                    </p>


                    <strong>
                      ₹{Math.round(product.price * 83)}
                    </strong>


                    {/* BUTTONS */}

                    <div className="wishlist-buttons">


                      <button
                        type="button"
                        onClick={() =>
                          handleAddToCart(product)
                        }
                      >
                        ADD TO BAG
                      </button>


                      <button
                        type="button"
                        className="remove-wishlist"
                        onClick={() =>
                          handleRemove(product.id)
                        }
                      >
                        REMOVE
                      </button>


                    </div>


                  </div>


                </div>

              ))}


            </div>

          </>

        )}


      </main>

    </>
  );
}


export default Wishlist;