import { useState } from 'react';
import './Login.css'
import { assets } from '../../assets/assets';

const Login = ({ setShowLogin }) => {

  const [currentForm, setCurrentForm] = useState('Login'); // 'Login' or 'Sign Up'

  const handleCloseForm = () => {
    setShowLogin(false);
  }


  return (
    <>
      <div className='login'>
        <form className="login-container">
          <div className="login-title">
            <h2>{currentForm }</h2>
            <img onClick={handleCloseForm} src={assets.cross_icon} alt="" />
          </div>

          <div className="login-input">
            {currentForm === "Login" ? <></> : <input type="text" placeholder='Enter Name' required /> }
            <input type="email" placeholder='Enter Email' required />
            <input type="password" placeholder='Enter Password' required />
          </div>

          <button>{currentForm === 'Sign Up' ? 'Create Account' : 'Login'}</button>

          <div className="login-condition">
            <input type="checkbox" required />
            <p>I agree to the Terms and Conditions</p>
          </div>
          {
            currentForm === 'Login' ?
              <p>Already have an account? <span onClick={() => setCurrentForm('Sign Up')}>Login</span></p> :
              <p>Create Account? <span onClick={() => setCurrentForm('Login')}>Click here</span></p>
          }
        </form>
      </div>
    </>
  )
}

export default Login
