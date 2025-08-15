import React, { useContext } from 'react'
import '../styles/card.css';
import { CartContext } from '../context/CartContext.jsx';

const Card = ({ data }) => {
  
  const { id, title, brand, category, price, rating, stock, description, images } = data;

  const{addToCart} = useContext(CartContext);

  return (
     <div className="container">
        <div className="row align-items-center">
          
          <div className="card-left">
            <div className="card-body">
              <h5 className="card-title">{title}</h5>
            <p className="card-sub-title mt-2 ">Brand: {brand} | Category: {category}</p>
            <p className="card-text">Price: {price}</p>
            <p className="card-text">Rating: {rating} | Stock: {stock}</p>
              <p className="card-text">{description}</p>
              <button className="btn btn-primary" onClick={()=>addToCart(data)}>Add to Cart</button>
            </div>
          </div>

          
          <div className="card-right">
            <img
              src={images[0]}
              className="img-fluid rounded-end"
              alt={title}
              style={{
                width: '100%', // take full column width
                maxWidth: '150px', // cap size
                height: '150px',
                objectFit: 'cover'
              }}
            />
          </div>
        </div>
      </div>
  )
}

export default Card