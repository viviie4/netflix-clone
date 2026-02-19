import React from "react";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">Netflix</div>
      <div className="nav-items">
        <input type="text" placeholder="Search" />
        <img 
          src="https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png" 
          alt="Profile" 
          className="profile"
        />
      </div>
    </nav>
  );
};

export default Navbar;
