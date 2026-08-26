import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import "./Login.css";


function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();


  const handleLogin = () => {

    // EMPTY CHECK

    if (email === "" || password === "") {

      alert("Please enter email and password");

      return;
    }


    // GET REGISTERED USER

    const registeredUser =
      JSON.parse(localStorage.getItem("user"));


    // USER NOT REGISTERED

    if (!registeredUser) {

      alert("Please register first");

      return;
    }


    // EMAIL CHECK

    if (email !== registeredUser.email) {

      alert("Email is incorrect");

      return;
    }


    // PASSWORD CHECK

    if (password !== registeredUser.password) {

      alert("Password is incorrect");

      return;
    }


    // LOGIN SUCCESS

    localStorage.setItem("isLoggedIn", "true");

    alert("Login Successful");

    navigate("/home");

  };


  return (
    <div className="login-page">

      <div className="login-box">


        <div className="login-logo">
          myntra
        </div>


        <h2>
          Login
        </h2>


        <p className="login-text">
          Login to continue shopping
        </p>


        <input
          type="email"
          placeholder="Email Address"
          className="login-input"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />


        <input
          type="password"
          placeholder="Password"
          className="login-input"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />


        <div className="forgot-password">
          Forgot Password?
        </div>


        <button
          type="button"
          className="login-btn"
          onClick={handleLogin}
        >
          LOGIN
        </button>


        <p className="signup-text">

          Don't have an account?{" "}

          <Link to="/register">
            Create Account
          </Link>

        </p>


      </div>

    </div>
  );
}


export default Login;