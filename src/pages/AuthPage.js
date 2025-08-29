// pages/AuthPage.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const AuthPage = () => {
  const [isSignup, setIsSignup] = useState(false);
  const navigate = useNavigate();

  const handleProceed = () => {
    // TODO: validate form inputs before navigation
    navigate("/exams");
  };

  return (
    <div className="container">
      <h1>{isSignup ? "Sign Up" : "Login"}</h1>

      <div className="user-input">
        {isSignup ? (
          <>
            <label>Full Name</label>
            <input type="text" placeholder="Enter your name" />

            <label>Email</label>
            <input type="email" placeholder="Enter your email" />

            <label>Phone</label>
            <input type="text" placeholder="Enter your phone number" />

            <label>Role</label>
            <select>
              <option value="student">Student</option>
              <option value="teacher">Teacher</option>
            </select>

            <label>Password</label>
            <input type="password" placeholder="Enter password" />
          </>
        ) : (
          <>
            <label>Email / Phone</label>
            <input type="text" placeholder="Enter your email or phone" />

            <label>Password</label>
            <input type="password" placeholder="Enter your password" />

            <div className="forgot-link">
              <a href="#">Forgot Password?</a>
            </div>
          </>
        )}
      </div>

      <button className="continue-btn" onClick={handleProceed}>
        Proceed
      </button>

      <div className="toggle-auth">
        {isSignup ? (
          <p>
            Already have an account?{" "}
            <span onClick={() => setIsSignup(false)}>Login</span>
          </p>
        ) : (
          <p>
            Don’t have an account?{" "}
            <span onClick={() => setIsSignup(true)}>Sign Up</span>
          </p>
        )}
      </div>

      <div className="social-login">
        <button className="google-btn">Login with Google</button>
        <button className="cognito-btn">Login with AWS Cognito</button>
      </div>
    </div>
  );
};

export default AuthPage;
