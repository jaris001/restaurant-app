import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'

const Footer = () => {
  return (
    <div className='footer' id='footer'>
      <div className="footer-content">
        <div className="footer-content-left">
          <img className='footer-logo' src={assets.logo} alt="" />

          <div className="social-icons">
            <img src={assets.facebook_icon} alt="facebook" />
            <img src={assets.twitter_icon} alt="twitter" />
            <img src={assets.linkedin_icon} alt="linkedin" />
          </div>
        </div>

        <div className="footer-content-middle">
          <h2>COMPANY</h2>
          <ul>
            <li>Home</li>
            <li>About Us</li>
            <li>Delivery</li>
            <li>Privacy policy</li>
          </ul>
        </div>
        <div className="footer-content-right">
          <h2>GET IN TOUCH</h2>
          <ul>
            <li>phone: (+234) 810-854-7989</li>
            <li>email: info@flavortown.com</li>
          </ul>
        </div>
      </div>
      <p>FlavorTown Restaurant — Where great taste meets unforgettable experiences.
        Freshly prepared meals, top-notch service, and a cozy atmosphere await you.
      </p>
      <hr />
      <p className='copywrite'>
        &copy; 2024 FlavorTown. All rights reserved.
      </p>
    </div>
  )
}

export default Footer
