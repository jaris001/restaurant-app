import React, { useContext } from 'react'
import { StoreContext } from '../../context/StoreContext';
import './Cart.css'

const Cart = () => {

  const { cartItems, food_list, removeFromCart } = useContext(StoreContext);

  return (
    <div className='cart'>
      <div className="cart-items">
        <div className="cart-items-title">
          <p>Items</p>
          <p>Title</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>
        <br />
        <hr />
        {food_list.map((food, index) => {
          if (cartItems[food._id] > 0) {
            return (
              <div className="cart-items-title item" key={index}>
                <img src={food.image} alt={food.name} />
                <p>{food.name}</p>
                <p>${food.price}</p>
                <p>{cartItems[food._id]}</p>
                <p>${(food.price * cartItems[food._id]).toFixed(2)}</p>
                <p className='remove' onClick={() => removeFromCart(food._id)}>X</p>
              </div>
            );
          }
        })}
      </div>

      <div className="cart-bottom">
        <div className="cart-total">
          <h1>Cart Totals</h1>
          <div>
            <div className="cart-total-details">
              <p>Subtotal</p>
              <p>{0}</p>
            </div>
            <hr />
            <div className="cart-total-details">
              <p>Delivery Fee</p>
              <p>{2}</p>
            </div>
            <hr />
            <div className="cart-total-details">
              <b>Total</b>
              <b>{0 + 2}</b>
            </div>
          </div>
          <button>Proceed to Checkout</button>
        </div>
        <div className='cart-promocode'>
          <div>
            <p>If you have a promo code, enter it here:</p>
            <div className="cart-promocode-input">
              <input type="text" placeholder='promo code' />
              <button>Submit</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart
