import React from "react";
import "./SignUp.css";
import { useNavigate } from "react-router-dom";

function SignUp({ isOpen, onClose }) {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/profile");
  };

  if (!isOpen) return null;

  return (
    <div className="signup-modal" onClick={onClose}>
      <div className="signup-modal-inner" onClick={e => e.stopPropagation()}>
        <button className="signup-close-btn" onClick={onClose}>✕</button>
        <form className="signup-form" onSubmit={handleSubmit}>
          <h2>Create Your Account</h2>
          
          <label>
            First Name <span className="required">*</span>
            <input type="text" placeholder="Enter your first name" required />
          </label>

          <label>
            Last Name <span className="required">*</span>
            <input type="text" placeholder="Enter your last name" required />
          </label>

          <label>
            Email <span className="required">*</span>
            <input type="email" placeholder="Enter your email" required />
          </label>

          <label>
            Profession <span className="required">*</span>
            <input type="text" placeholder="e.g., Software Engineer" required />
          </label>

          <label>
            Birth Date <span className="required">*</span>
            <input type="date" required />
          </label>

          <label>
            Password <span className="required">*</span>
            <input type="password" placeholder="Enter a strong password" required />
          </label>

          <label>
            Confirm Password <span className="required">*</span>
            <input type="password" placeholder="Re-enter your password" required />
          </label>

          <button type="submit">Sign Up</button>

          <div className="links">
            <p>Already have an account? <a href="#!" onClick={(e) => { e.preventDefault(); }}>Sign In</a></p>
          </div>
        </form>
      </div>
    </div>
  );
}

export default SignUp;
