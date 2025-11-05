import React from 'react'
import { CartContext } from '../Context/cartContext'
import { useContext } from 'react'

function Basket() {
    const {cartItems} = useContext(CartContext)
    const totalcartValue = Math.floor(Object.values(cartItems).reduce((acc,item)=>{
        acc += (item.product.price * item.count)
        return acc
    },0))
  return (
    <>
        {
            totalcartValue ? (
                <div className=' fixed bottom-5 right-3'>
                    <div className=' bg-sky-400 text-white p-2'>
                        Basket ₹{totalcartValue}
                    </div>
                </div>
            ) : (null)
        }
    </>
    
  )
}

export default Basket
