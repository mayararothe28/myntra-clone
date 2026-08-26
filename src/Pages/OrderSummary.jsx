import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import Navbar from "../Components/Navbar";

import "./OrderSummary.css";


function OrderSummary() {

  const navigate = useNavigate();

  const cart = useSelector(
    (state) => state.shopping.cart
  );


  // TOTAL ITEMS

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );


  // TOTAL PRICE

  const totalPrice = cart.reduce(
    (total, item) => {

      const price = Math.round(item.price * 83);

      return total + price * item.quantity;

    },
    0
  );


  return (
    <>
      <Navbar />

      <main className="order-summary-page">

        <div className="order-summary-box">

          <h2>
            Order Summary
          </h2>


          <p>
            Total Items: <strong>{totalItems}</strong>
          </p>


          {/* PRODUCTS */}

          <div className="order-products">

            {cart.map((item) => (

              <div
                className="order-product"
                key={`${item.id}-${item.selectedSize}`}
              >

                <img
                  src={item.thumbnail}
                  alt={item.title}
                />


                <div>

                  <h3>
                    {item.title}
                  </h3>

                  <p>
                    Size: {item.selectedSize}
                  </p>

                  <p>
                    Quantity: {item.quantity}
                  </p>

                  <strong>
                    ₹
                    {Math.round(item.price * 83) *
                      item.quantity}
                  </strong>

                </div>

              </div>

            ))}

          </div>


          {/* TOTAL */}

          <div className="order-total">

            <span>
              Total Amount
            </span>

            <strong>
              ₹{totalPrice}
            </strong>

          </div>


          {/* CONFIRM ORDER */}

         <button
  type="button"
  onClick={() => navigate("/order-success")}
>
  CONFIRM ORDER
</button>


        </div>

      </main>
    </>
  );
}


export default OrderSummary;