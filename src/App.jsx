import { use, useEffect , useState } from "react";
import axios from "axios";
import CardListing from "./components/CardListing.jsx";
import Pagination from "./components/Pagination.jsx";
import { CartProvider } from "./context/CartContext.jsx";
import CartPanel from "./components/CartPanel.jsx";
import './styles/app.css';

import { BsCart } from 'react-icons/bs';
const App = () => {


  const [products, setProducts] = useState([]);

  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 5;

  const [cartOpen, setCartOpen] = useState(false);
  const toggleCart = () => {
    setCartOpen(!cartOpen);
  };

  useEffect(()=>{console.log(products)},[products])

  useEffect(() => {
    axios.get('https://dummyjson.com/products')
  .then(function (response) {
    // handle success
    setProducts(response.data.products);
  })
  .catch(function (error) {
    // handle error
    console.log(error);
  })
  .finally(function () {
    // always executed
  });
  }, [])
  

  const indexofLastProduct = currentPage * productsPerPage;
  const indexofFirstProduct = indexofLastProduct - productsPerPage;
  const currentProducts = products.slice(indexofFirstProduct, indexofLastProduct);

  const totalPages = Math.ceil(products.length / productsPerPage);
  const pageNumbers = [];

  for (let i = 1; i <= totalPages; i++) {
    pageNumbers.push(i);
  }

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber)
  }

  return (
    <CartProvider>
      <div className="container mt-2 py-3 bg-light">
      <button className="view-cart" onClick={toggleCart} ><BsCart /> View Cart</button>
      
      <CartPanel isOpen={cartOpen} toggleCart={toggleCart} />
      <CardListing currentProducts={currentProducts}  />
    
      <Pagination 
        currentPage={currentPage} 
        totalPages={totalPages} 
        pageNumbers={pageNumbers} 
        handlePageChange={handlePageChange} 
      />
    
    </div>
    </CartProvider> 
  )
}

export default App