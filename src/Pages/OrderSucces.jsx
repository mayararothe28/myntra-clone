import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import Navbar from "../Components/Navbar";

import { clearCart } from "../Redux/CartSlice";

import "./OrderSuccess.css";


function OrderSuccess() {

  const navigate = useNavigate();

  const dispatch = useDispatch();


  const handleContinueShopping = () => {

    dispatch(clearCart());

    navigate("/home");

  };


  
  return (
    <>
      <Navbar />

      <main className="order-success-page">

        <div className="success-box">

          <div className="success-icon">
            ✓
          </div>


          <h1>
            Order Placed Successfully!
          </h1>


          <p>
            Thank you for shopping with Myntra.
          </p>


          <p>
            Your order has been confirmed.
          </p>


          <button
            type="button"
            onClick={handleContinueShopping}
          >
            CONTINUE SHOPPING
          </button>

        </div>

      </main>
    </>
  );
}


export default OrderSuccess;