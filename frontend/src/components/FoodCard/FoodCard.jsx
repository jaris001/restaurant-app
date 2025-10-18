import React from 'react'
import { assets, food_list } from '../../assets/assets'
import './FoodCard.css'
import { useContext } from 'react'
import { StoreContext } from '../../context/StoreContext'

const FoodCard = ({ id, name, image, price, description }) => {

  const { cartItems, addToCart, removeFromCart } = useContext(StoreContext)


  return (
    <div className='food-card'>
      <div className="img-container">
        <img className='food-img' src={image} alt={name} />
        {!cartItems[id] ?
          <img className='add'
            onClick={() => addToCart(id)}
            src={assets.add_icon_white} /> :
          <div className='food-item-counter'>
            <img onClick={() => removeFromCart(id)} src={assets.remove_icon_red} />
            <p>{cartItems[id]}</p>
            <img onClick={() => addToCart(id)} src={assets.add_icon_green} />
          </div>
        }

      </div>
      <div className="food-info">
        <div className='food-rating'>
          <p>{name}</p>
          <img src={assets.rating_starts} />
        </div>
        <p className="food-description">
          {description}
        </p>
        <p className="food-price">${price}</p>
      </div>
    </div>
  )
}

export default FoodCard
