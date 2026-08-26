import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Footer from "../Components/Footer";

import Navbar from "../Components/Navbar";

import "./Address.css";

function Address() {
  const navigate = useNavigate();

  const [address, setAddress] = useState({
    name: "",
    mobile: "",
    pincode: "",
    city: "",
    state: "",
    house: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setAddress({
      ...address,
      [name]: value,
    });
  };

  const handleContinue = (e) => {
    e.preventDefault();

    if (
      !address.name ||
      !address.mobile ||
      !address.pincode ||
      !address.city ||
      !address.state ||
      !address.house
    ) {
      alert("Please fill all details");
      return;
    }

    navigate("/order-summary");
  };

  return (
    <>
      <Navbar />

      <main className="address-page">
        <div className="address-box">
          <h2>Add Delivery Address</h2>

          <form onSubmit={handleContinue}>
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={address.name}
              onChange={handleChange}
            />

            <input
              type="tel"
              name="mobile"
              placeholder="Mobile Number"
              value={address.mobile}
              onChange={handleChange}
            />

            <input
              type="text"
              name="pincode"
              placeholder="Pincode"
              value={address.pincode}
              onChange={handleChange}
            />

            <input
              type="text"
              name="city"
              placeholder="City"
              value={address.city}
              onChange={handleChange}
            />

            <input
              type="text"
              name="state"
              placeholder="State"
              value={address.state}
              onChange={handleChange}
            />

            <textarea
              name="house"
              placeholder="House No, Building, Street, Area"
              value={address.house}
              onChange={handleChange}
            />

            <button type="submit">CONTINUE</button>
          </form>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default Address;
