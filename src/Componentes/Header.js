import React from "react";
 // if you have separate css

function Header() {
  return (
    <div className="navbar">
      <h2>🛒 Fake Store</h2>

      <div className="nav-links">
         <a href="/login">Login</a>
        <a href="/">Home</a>
        <a href="/about">About</a>
       
      </div>
    </div>
  );
}

export default Header;