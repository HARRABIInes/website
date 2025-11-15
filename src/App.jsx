import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Header from  "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import SignIn from "./pages/SignIn";
import "./App.css";
import SignUp from "./pages/SignUp";
import Profile from "./pages/profile";
import Project from "./pages/Project";


function App() {
  const [showSignUp, setShowSignUp] = useState(false);
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [user, setUser] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("visionize_user") || '{}') || {};
      if (!saved.email) {
        saved.email = localStorage.getItem("visionize_email") || "";
      }
      return saved;
    } catch {
      return { email: localStorage.getItem("visionize_email") || "" };
    }
  });
  const [userForm, setUserForm] = useState({
    photo: user?.photo || "",
    firstName: user?.firstName || "",
    lastName: user?.lastName || "",
    email: user?.email || "",
    birthDate: user?.birthDate || "",
    profession: user?.profession || "",
    bio: user?.bio || "",
  });

  const handleSaveProfile = (e) => {
    e.preventDefault();
    const updatedUser = {
      photo: userForm.photo,
      firstName: userForm.firstName,
      lastName: userForm.lastName,
      email: userForm.email,
      birthDate: userForm.birthDate,
      profession: userForm.profession,
      bio: userForm.bio,
    };
    setUser(updatedUser);
    localStorage.setItem("visionize_user", JSON.stringify(updatedUser));
    setShowEditProfile(false);
  };

  const openEditProfile = () => {
    setUserForm({
      photo: user?.photo || "",
      firstName: user?.firstName || "",
      lastName: user?.lastName || "",
      email: user?.email || "",
      birthDate: user?.birthDate || "",
      profession: user?.profession || "",
      bio: user?.bio || "",
    });
    setShowEditProfile(true);
  };

  return (
    <BrowserRouter>
      <Header 
        onOpenSignUp={() => setShowSignUp(true)}
        onOpenEditProfile={openEditProfile}
      />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signin" element={<SignIn onOpenSignUp={() => setShowSignUp(true)} />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/project/:id" element={<Project />} />
      </Routes>
      <SignUp isOpen={showSignUp} onClose={() => setShowSignUp(false)} />
      
      {/* === EDIT PROFILE MODAL === */}
      {showEditProfile && (
        <div className="modal" onClick={() => setShowEditProfile(false)}>
          <div className="modal-inner" onClick={e=>e.stopPropagation()}>
            <h2>Edit Profile</h2>
            <form onSubmit={handleSaveProfile} className="form">
              <label>
                Photo URL
                <input 
                  type="url"
                  value={userForm.photo} 
                  onChange={e => setUserForm(f => ({ ...f, photo: e.target.value }))} 
                  placeholder="https://example.com/photo.jpg"
                />
              </label>
              <div className="row">
                <label>
                  First Name
                  <input 
                    value={userForm.firstName} 
                    onChange={e => setUserForm(f => ({ ...f, firstName: e.target.value }))} 
                    required 
                  />
                </label>
                <label>
                  Last Name
                  <input 
                    value={userForm.lastName} 
                    onChange={e => setUserForm(f => ({ ...f, lastName: e.target.value }))} 
                    required 
                  />
                </label>
              </div>
              <label>
                Email (read-only)
                <input 
                  type="email"
                  value={userForm.email} 
                  disabled
                />
              </label>
              <label>
                Birth Date
                <input 
                  type="date"
                  value={userForm.birthDate} 
                  onChange={e => setUserForm(f => ({ ...f, birthDate: e.target.value }))} 
                />
              </label>
              <label>
                Profession
                <input 
                  value={userForm.profession} 
                  onChange={e => setUserForm(f => ({ ...f, profession: e.target.value }))} 
                  placeholder="e.g., Software Engineer"
                />
              </label>
              <label>
                Bio
                <textarea 
                  value={userForm.bio} 
                  onChange={e => setUserForm(f => ({ ...f, bio: e.target.value }))} 
                  placeholder="Tell us about yourself"
                  rows="4"
                />
              </label>

              <div className="actions">
                <button type="button" className="btn" onClick={() => setShowEditProfile(false)}>Cancel</button>
                <button type="submit" className="btn primary">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}
      
      <Footer />
    </BrowserRouter>
  );
}

export default App;



