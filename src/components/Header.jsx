import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import "./Header.css";

export default function Header({ onOpenSignUp, onOpenEditProfile }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const email = localStorage.getItem("visionize_email");
  const isLoggedIn = !!email;

  const handleProfileClick = () => {
    setShowProfileMenu(!showProfileMenu);
  };

  const handleEditClick = () => {
    setShowProfileMenu(false);
    onOpenEditProfile();
  };

  const handleSignOut = () => {
    localStorage.removeItem("visionize_email");
    localStorage.removeItem("visionize_session");
    setShowProfileMenu(false);
    navigate('/');
  };

  return (
    <header className="header">
      <div className="logo-container">
        <Link to="/">
        <img src="src/assets/images/logo.png" width="200" alt="Visionize logo" />
        </Link>
        <h1 className="site-title">Visionize</h1>
       
      </div>

      <nav className="navbar">
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><a href="#discover">Discover</a></li>
          <li><a href="#tools">Tools</a></li>
          <li><a href="#tutorial">Tutorial</a></li>
          {(location.pathname === '/profile' || location.pathname.startsWith('/project/')) && isLoggedIn ? (
            <li className="profile-menu-container">
              <button className="profile-icon" onClick={handleProfileClick}>
                👤
              </button>
              {showProfileMenu && (
                <div className="profile-dropdown">
                  <p className="profile-email">{email}</p>
                  <button className="dropdown-item" onClick={handleEditClick}>Edit Profile</button>
                  <button className="dropdown-item" onClick={handleSignOut}>Sign Out</button>
                </div>
              )}
            </li>
          ) : (
            <>
              <li><Link to="/signin">Sign In</Link></li>
              <li><a href="#!" onClick={(e) => { e.preventDefault(); onOpenSignUp(); }} className="signup-link">Sign Up</a></li>
            </>
          )}
        </ul>
      </nav>
    </header>
  );
}
