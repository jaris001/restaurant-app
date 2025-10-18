import React, { useState } from 'react'
import Navbar from './components/Navbar/Navbar'
import Home from './pages/Home/Home'
import Cart from './pages/Cart/Cart'
import PlaceOrder from './pages/PlaceOrder/PlaceOrder'
import { Route, Routes } from 'react-router-dom'
import Footer from './components/Footer/Footer'
import Login from './components/Login/Login'

const App = () => {

  const [showLogin, setShowLogin] = useState(false);

  return (
    <div className='container'>
    {showLogin && <Login setShowLogin={setShowLogin} />}
    <div className='app'>
      <Navbar setShowLogin={setShowLogin} />
      <Routes> 
        <Route path='/' element={<Home />} />
        <Route path='/Cart' element={<Cart />} />
        <Route path='/PlaceOrder' element={<PlaceOrder />} />
      </Routes>
    </div>
    <Footer />
    </div>
  )
}

export default App
