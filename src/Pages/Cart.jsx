
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import Navbar from "../Components/Navbar";

import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart
} from "../Redux/CartSlice";

import "./Cart.css";


function Cart() {

  const cart = useSelector(
    (state) => state.shopping.cart
  );

  const dispatch = useDispatch();

  const navigate = useNavigate();


  // =========================
  // TOTAL ITEMS
  // =========================

  const totalItems = cart.reduce(
    (total, item) => {

      return total + item.quantity;

    },
    0
  );


  // =========================
  // TOTAL AMOUNT
  // =========================

  const totalAmount = cart.reduce(
    (total, item) => {

      const price = Math.round(item.price * 83);

      return total + price * item.quantity;

    },
    0
  );


  // =========================
  // EMPTY CART
  // =========================

  if (cart.length === 0) {

    return (
      <>
        <Navbar />

        <main className="cart-page">

          <div className="empty-cart">

            <div className="empty-cart-icon">
              🛍️
            </div>

            <h2>
              Your Bag is Empty
            </h2>

            <p>
              Add some products to your bag and shop now.
            </p>

            <button
              type="button"
              onClick={() => navigate("/products")}
            >
              CONTINUE SHOPPING
            </button>

          </div>

        </main>
      </>
    );

  }


  // =========================
  // CART PAGE
  // =========================

  return (
    <>
      <Navbar />

      <main className="cart-page">

        <h1>
          SHOPPING BAG
        </h1>


        <div className="cart-layout">


          {/* =========================
              LEFT SIDE
          ========================= */}

          <div className="cart-items">


            {cart.map((item) => {

              const price =
                Math.round(item.price * 83);


              return (

                <div
                  className="cart-item"
                  key={item.id + "-" + item.selectedSize}
                >


                  {/* PRODUCT IMAGE */}

                  <img
                    src={item.thumbnail}
                    alt={item.title}
                  />


                  {/* PRODUCT DETAILS */}

                  <div className="cart-item-details">


                    <h3>
                      {item.title}
                    </h3>


                    <p>
                      {item.brand || "Fashion Brand"}
                    </p>


                    {/* SIZE */}

                    <div className="cart-size">

                      Size:

                      <strong>
                        {item.selectedSize || "M"}
                      </strong>

                    </div>


                    {/* PRICE */}

                    <strong className="cart-price">
                      ₹{price}
                    </strong>


                    {/* =========================
                        QUANTITY
                    ========================= */}

                    <div className="quantity-box">


                      {/* MINUS */}

                      <button
                        type="button"
                        onClick={() => {

                          dispatch(
                            decreaseQuantity({
                              id: item.id,
                              selectedSize: item.selectedSize
                            })
                          );

                        }}
                      >
                        −
                      </button>


                      {/* NUMBER */}

                      <span>
                        {item.quantity}
                      </span>


                      {/* PLUS */}

                      <button
                        type="button"
                        onClick={() => {

                          dispatch(
                            increaseQuantity({
                              id: item.id,
                              selectedSize: item.selectedSize
                            })
                          );

                        }}
                      >
                        +
                      </button>


                    </div>


                    {/* =========================
                        REMOVE
                    ========================= */}

                    <button
                      type="button"
                      className="remove-button"
                      onClick={() => {

                        dispatch(
                          removeFromCart({
                            id: item.id,
                            selectedSize: item.selectedSize
                          })
                        );

                      }}
                    >
                      REMOVE
                    </button>


                  </div>

                </div>

              );

            })}


          </div>


          {/* =========================
              RIGHT SIDE
          ========================= */}

          <div className="cart-summary">


            <h2>
              PRICE DETAILS
            </h2>


            {/* TOTAL ITEMS */}

            <div className="summary-row">

              <span>
                Total Items
              </span>

              <span>
                {totalItems}
              </span>

            </div>


            {/* TOTAL MRP */}

            <div className="summary-row">

              <span>
                Total MRP
              </span>

              <span>
                ₹{totalAmount}
              </span>

            </div>


            {/* DISCOUNT */}

            <div className="summary-row">

              <span>
                Discount
              </span>

              <span className="discount-text">
                ₹0
              </span>

            </div>


            <hr />


            {/* FINAL TOTAL */}

            <div className="summary-total">

              <span>
                Total Amount
              </span>

              <strong>
                ₹{totalAmount}
              </strong>

            </div>


            {/* PLACE ORDER */}

            <button 
  type="button" 
  className="place-order-button" 
  onClick={() => navigate("/address")}
>
  PLACE ORDER
</button>


          </div>


        </div>

      </main>

    </>
  );

}


export default Cart;

