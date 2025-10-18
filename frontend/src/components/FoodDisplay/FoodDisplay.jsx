import React from 'react'
import './FoodDisplay.css'
import { useContext } from 'react'
import { StoreContext } from '../../context/StoreContext' 
import FoodCard from '../FoodCard/FoodCard'

const FoodDisplay = ({category}) => {

  const {food_list} = useContext(StoreContext)

  const filteredFood = food_list.filter(food => category === "All" || food.category === category);
  return (
    <div className='food-display'>
      <h2>Top dishes near you</h2>
      <div className="food-list">
        {filteredFood.map((food, index) => {
          return (
            <FoodCard key={index}
              id={food._id}
              name={food.name}
              image={food.image} 
              price={food.price} 
              description={food.description} />
          )
        })}
      </div>
    </div>
  )
}

export default FoodDisplay;