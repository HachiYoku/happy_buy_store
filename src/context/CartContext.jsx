import { createContext, useState,useEffect } from "react";

export const CartContext = createContext();

export const CartProvider = (props) => {
  const [cartItems, setCartItems] = useState([])


    useEffect(() => { console.log(cartItems) }, [cartItems])

    const addToCart = (product) => {
  const item = cartItems.find(item => item.product.id === product.id);
  if (!item) {
    setCartItems([...cartItems, { product, count: 1 }]);
  } else {
    const updatedCart = cartItems.map(eachItem => {
      if (eachItem.product.id === product.id) {
        return { ...eachItem, count: eachItem.count + 1 };
      }
      return eachItem;
    });
    setCartItems(updatedCart);
  }
};

const removeFromCart = (id) => {
  const item = cartItems.find(item => item.product.id === id);
  if (item) {
    let updatedCart;
    if (item.count === 1) {
      updatedCart = cartItems.filter(item => item.product.id !== id);
    } else {
      updatedCart = cartItems.map(eachItem => {
        if (eachItem.product.id === id) {
          return { ...eachItem, count: eachItem.count - 1 };
        }
        return eachItem;
      });
    }
    setCartItems(updatedCart);
  }
};


    const updateCartItemCount = (count, product) => {
        const item = cartItems.find(item => item.id === product.id)
        if(item) {
            let updatedCart;
            if(count === 0) {
                updatedCart = cartItems.filter(item => item.id !== product.id)
            } else {
                updatedCart = cartItems.map(eachItem => {
                    if(eachItem.id === product.id) {
                        return {
                            ...eachItem,
                            count: count
                        }
                    }
                    return eachItem
                })
            }
            setCartItems(updatedCart)
        }
    }

    const getTotalAmount = () => {
        const totalAmount = cartItems.reduce((sum, item) => {
            const product = PRODUCTS.find(product => product.id === item.id)
            if(item.count === 1) {
                sum += product.price
            } else {
                sum += product.price * item.count
            }
            return sum
        }, 0)
        return totalAmount.toFixed(2)
    }
  
    const contextValue = { cartItems, addToCart, removeFromCart, updateCartItemCount, getTotalAmount}
    



    return (
        <CartContext.Provider value={contextValue}>
            {props.children}
        </CartContext.Provider>
    );
};