import React from 'react'
import Card from './Card.jsx';

const CardListing = (props) => {
  const { currentProducts } = props;
  return (
    <div>
      <h1 className="">HappyBuy OnlineStore</h1>
      <div className='d-flex flex-wrap justify-content-center gap-3'>
        {
          currentProducts.map((products) =>
          {return <Card key={products.id} data={products}  />})
        }
      </div>
    </div>
  )
}

export default CardListing