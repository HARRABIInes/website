import React, { useState } from "react";
import "./SignIn.css";
import { useNavigate } from "react-router-dom";

const SignIn = ({ onOpenSignUp }) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // Sauvegarder l'email dans localStorage
    localStorage.setItem("visionize_email", email);
    localStorage.setItem("visionize_session", JSON.stringify({ email, loggedIn: true }));
    navigate("/profile");
  };
  return (
    <div className="signin-page">
      <form className="signin-form" onSubmit={handleSubmit}>
        <h2>Sign In</h2>
        <input 
          type="email" 
          placeholder="Email" 
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required 
        />
        <input type="password" placeholder="Password" required />
        <button type="submit" className="signin-submit">Login</button>

        <div className="signin-footer-links">
          <button type="button" className="link-button">Forgot password?</button>
          <p className="no-account">
            Don't have an account?{" "}
            <a href="#!" onClick={(e) => { e.preventDefault(); onOpenSignUp(); }} className="signup-link">Sign up</a>
          </p>
        </div>
      </form>
    </div>
  );
};

export default SignIn;

