import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import Footer from "../Components/Footer";

import Navbar from "../Components/Navbar";

import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
} from "../REDUX/CartSlice";

import "./Cart.css";

function Cart() {
  const cart = useSelector((state) => state.shopping.cart);

  const dispatch = useDispatch();

  const navigate = useNavigate();

  const totalItems = cart.reduce((total, item) => {
    return total + item.quantity;
  }, 0);

  const totalAmount = cart.reduce((total, item) => {
    const price = Math.round(item.price * 83);

    return total + price * item.quantity;
  }, 0);

  if (cart.length === 0) {
    return (
      <>
        <Navbar />

        <main className="cart-page">
          <div className="empty-cart">
            <div className="empty-cart-icon">🛍️</div>

            <h2>Your Bag is Empty</h2>

            <p>Add some products to your bag and shop now.</p>

            <button type="button" onClick={() => navigate("/products")}>
              CONTINUE SHOPPING
            </button>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="cart-page">
        <h1>SHOPPING BAG</h1>

        <div className="cart-layout">
          <div className="cart-items">
            {cart.map((item) => {
              const price = Math.round(item.price * 83);

              return (
                <div
                  className="cart-item"
                  key={item.id + "-" + item.selectedSize}
                >
                  <img src={item.thumbnail} alt={item.title} />

                  <div className="cart-item-details">
                    <h3>{item.title}</h3>

                    <p>{item.brand || "Fashion Brand"}</p>

                    <div className="cart-size">
                      Size:
                      <strong>{item.selectedSize || "M"}</strong>
                    </div>

                    <strong className="cart-price">₹{price}</strong>

                    <div className="quantity-box">
                      <button
                        type="button"
                        onClick={() => {
                          dispatch(
                            decreaseQuantity({
                              id: item.id,
                              selectedSize: item.selectedSize,
                            }),
                          );
                        }}
                      >
                        −
                      </button>

                      {/* NUMBER */}

                      <span>{item.quantity}</span>

                      <button
                        type="button"
                        onClick={() => {
                          dispatch(
                            increaseQuantity({
                              id: item.id,
                              selectedSize: item.selectedSize,
                            }),
                          );
                        }}
                      >
                        +
                      </button>
                    </div>

                    <button
                      type="button"
                      className="remove-button"
                      onClick={() => {
                        dispatch(
                          removeFromCart({
                            id: item.id,
                            selectedSize: item.selectedSize,
                          }),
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

          <div className="cart-summary">
            <h2>PRICE DETAILS</h2>

            <div className="summary-row">
              <span>Total Items</span>

              <span>{totalItems}</span>
            </div>

            <div className="summary-row">
              <span>Total MRP</span>

              <span>₹{totalAmount}</span>
            </div>

            <div className="summary-row">
              <span>Discount</span>

              <span className="discount-text">₹0</span>
            </div>

            <hr />

            <div className="summary-total">
              <span>Total Amount</span>

              <strong>₹{totalAmount}</strong>
            </div>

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
      <Footer />
    </>
  );
}

export default Cart;
