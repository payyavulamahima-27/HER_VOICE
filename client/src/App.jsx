
import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  Navigate
} from "react-router-dom";

import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Categories from "./pages/Categories.jsx";

import Admin from "./pages/Admin.jsx";
import Contact from "./pages/Contact.jsx";

function App() {
  return (
    <BrowserRouter>
      <div>
        {/* Navigation Bar */}
        <nav className="navbar">
          <div className="logo">
            <Link to="/">HER VOICE.</Link>
          </div>

          <div className="nav-links">
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/categories">Categories</Link>
            
            <Link to="/admin">Admin</Link>
            <Link to="/contact">Contact Us</Link>
          </div>
        </nav>

        {/* Separate Pages */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/categories" element={<Categories />} />
          
          <Route path="/admin" element={<Admin />} />
          <Route path="/contact" element={<Contact />} />

          {/* Invalid URL */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

        {/* Footer */}
        <footer className="footer">
          <h2>HER VOICE.</h2>
          <p>
            Empowering women through awareness and information.
          </p>
          <p>© 2026 HER VOICE. All rights reserved.</p>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
