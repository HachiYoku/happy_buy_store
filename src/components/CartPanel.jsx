import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import CartItem from "./CardItem.jsx";
import { BsChevronBarRight } from "react-icons/bs";

const CartPanel = ({ isOpen, toggleCart }) => {
  const { cartItems, removeFromCart } = useContext(CartContext);

  return (
    <>
      {/* Overlay */}
      <div
        className={`cart-overlay ${isOpen ? "active" : ""}`}
        onClick={toggleCart}
      ></div>

      {/* Slide-in panel */}
      <div className={`cart-panel ${isOpen ? "active" : ""}`}>
        <button className="btn btn-secondary mt-3" onClick={toggleCart}>
         <BsChevronBarRight/>
        </button>
        <h2>Your Cart</h2>
        {cartItems.length === 0 ? (
          <p>Cart is empty</p>
        ) : (
          cartItems.map(item => (
            <CartItem
              key={item.product.id}
              data={item}
              qty={item.count}
            />
          ))
        )}
        
      </div>
    </>
  );
};

export default CartPanel;
