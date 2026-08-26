import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import "./Register.css";


function Register() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const navigate = useNavigate();


  const handleRegister = () => {

    // EMPTY CHECK

    if (
      name === "" ||
      email === "" ||
      mobile === "" ||
      password === "" ||
      confirmPassword === ""
    ) {

      alert("Please fill all fields");

      return;
    }


    // PASSWORD CHECK

    if (password !== confirmPassword) {

      alert("Password does not match");

      return;
    }


    // USER OBJECT

    const user = {
      name: name,
      email: email,
      mobile: mobile,
      password: password,
    };


    // SAVE USER

    localStorage.setItem(
      "user",
      JSON.stringify(user)
    );


    alert("Registration Successful");


    // LOGIN PAGE

    navigate("/");

  };


  return (
    <div className="register-page">

      <div className="register-box">


        <div className="register-logo">
          myntra
        </div>


        <h2>
          Create Account
        </h2>


        <p className="register-text">
          Register to start shopping
        </p>


        <input
          type="text"
          placeholder="Full Name"
          className="register-input"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
        />


        <input
          type="email"
          placeholder="Email Address"
          className="register-input"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />


        <input
          type="tel"
          placeholder="Mobile Number"
          className="register-input"
          value={mobile}
          onChange={(e) =>
            setMobile(e.target.value)
          }
        />


        <input
          type="password"
          placeholder="Password"
          className="register-input"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />


        <input
          type="password"
          placeholder="Confirm Password"
          className="register-input"
          value={confirmPassword}
          onChange={(e) =>
            setConfirmPassword(e.target.value)
          }
        />


        <button
          type="button"
          className="register-btn"
          onClick={handleRegister}
        >
          REGISTER
        </button>


        <p className="login-text">

          Already have an account?{" "}

          <Link to="/">
            Login
          </Link>

        </p>


      </div>

    </div>
  );
}


export default Register;