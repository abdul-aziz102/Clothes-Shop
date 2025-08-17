import React, { useContext } from 'react'
import './CSS/ShopCategory.css'
import dropdown_icon from '../components/Assets/dropdown_icon.png'
import { ShopContext } from '../Context/ShopContext'
import Item from '../components/Item/Item'
const Collection = (props) => {
  const {all_product} = useContext(ShopContext)
  return (
    <div className='shop-category'>
        <h1>BEST COLLECTIONS</h1>
      <img src={props.banner} alt="" />
      <div className="shopcategory-indexSort">
        <p>
          <span>Showing 1-12</span> out of 36 products
        </p>
       
      </div>
      <div className="shopcategory-products">
        {all_product.map((item,i)=>{
         
            return <Item 
             key={i}
            id={item.id}
            name={item.name}
            image={item.image}
            new_price={item.new_price}
            old_price={item.old_price}
             />
        
        })

        }
      </div>
      <div className="shopcategory-loadmore">
        Explore more
      </div>
      </div>
  )
}

export default Collection