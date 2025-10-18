import React from 'react'
import './ExploreMenu.css'
import { menu_list } from '../../assets/assets'

const ExploreMenu = ({ category, setCategory }) => {

  const handleCategoryClick = (item) => {
    setCategory(prev => (prev === item.menu_name ? "All" : item.menu_name))
  }
  return (
    <div className='explore-menu' id='explore-menu'>
      <h1>Explore Our Menu</h1>
      <p className='text'>Discover a variety of delicious dishes crafted with the freshest ingredients.</p>
      <div className="menu-list">
        {menu_list.map(item => {
          return (
            <div onClick={() => handleCategoryClick(item)} className="menu-item" key={item.id}>
              <img className={category === item.menu_name ? "active" : ""} src={item.menu_image} alt={item.menu_name} />
              <p>{item.menu_name}</p>
              <p>{item.description}</p>
            </div>
          )
        })}
      </div>
      <hr />
    </div>
  )
}

export default ExploreMenu
