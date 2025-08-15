import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';
import logo from '../assets/logo.png';

const Navbar = () => {
  return (
      <nav className="navbar">
        
          <ul className="navbar-links">
            <li><Link to="/men">Men</Link></li>
            <li><Link to="/women">Women</Link></li>
            <li><Link to="/kids">Kids</Link></li>
            <li><Link to="/classics">Classics</Link></li>
            <li><Link to="/sport">Sport</Link></li>
            <li><Link to="/sale">Sale</Link></li>
          </ul>
        <div className="navbar-icons">
          <Link to="/login">👤</Link>
          <Link to="/cart">🛒</Link>
           {/* <nav className="navbar"> */}
        <div className="navbar-container">
          <Link to="/">
            <img src={logo} alt="Logo" className="navbar-logo" />
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
