import React,{useContext} from 'react'
import { CartContext } from '../Context/cartContext'
import { Link } from 'react-router-dom'
function Header() {
  const {cartItems} = useContext(CartContext)
  const totalCartItems = Object.values(cartItems).reduce((acc,item)=>{
    acc += item.count
    return acc
  },0)
  return (
    <div className='flex justify-evenly items-center p-5 bg-yellow-300 mt-3'>
        <div className=' text-teal-400 text-xl cursor-pointer font-serif'>
            <Link to="/">ProductList</Link>
        </div>
        <div className='text-teal-400 text-xl'>
            addCart({totalCartItems})
        </div>
      
    </div>
  )
}

export default Header
