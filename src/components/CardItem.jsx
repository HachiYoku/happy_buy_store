import React from 'react'
import { useContext } from "react";
import { CartContext } from "../context/CartContext.jsx";

const CardItem = ({ data, qty }) => {

  console.log(data);
  console.log(qty);

  const { addToCart, removeFromCart, updateCartItemCount } = useContext(CartContext);
  
  return (
    <div key={data.id} className="d-flex justify-content-between align-items-center mb-2">
      <span>{data.product.title} </span>
              <span>{data.count} </span>
              <button
                className="btn btn-sm btn-danger"
                onClick={() => removeFromCart(data.product.id)}
              >
                Remove
              </button>
    </div>
  )
}

export default CardItem