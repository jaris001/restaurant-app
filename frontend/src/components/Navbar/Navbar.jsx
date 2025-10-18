import React from 'react'
import './Navbar.css'
import { assets } from '../../assets/assets'
import { Link } from 'react-router-dom'

const Navbar = ({ setShowLogin }) => {

  const handleLoginClick = () => {
    setShowLogin(true);
  }

  return (
    <div className='navbar'>
      <Link to="/"><img src={assets.logo} alt="logo" className='logo' /></Link>
      <ul className='navbar-menu'>
        <Link to="/">Home</Link>
        <a href="#explore-menu">Menu</a>
        <a href="#footer">About Us</a>
      </ul>
      <div className="navbar-right">
        <img src={assets.search_icon} alt="" />
        <div className='search-icon'>
          <Link to="/cart"><img src={assets.basket_icon} alt="basket" /></Link>
          <div className='dot'></div>
        </div>
        <button onClick={handleLoginClick}>Login</button>
      </div>
    </div>
  )
}

export default Navbar
