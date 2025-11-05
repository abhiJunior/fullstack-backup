import { createContext, useState } from "react";  

export const CartContext = createContext();

const CartProvider = ({children}) =>{
    const [cartItems,setCartItems] = useState({
    //    id1 : {
    //     count : 10 ,
    //     product : {}
    //    }
    });
    return (
        <CartContext.Provider value={{cartItems,setCartItems}}>
            {children}
        </CartContext.Provider>
    )
}

export default CartProvider