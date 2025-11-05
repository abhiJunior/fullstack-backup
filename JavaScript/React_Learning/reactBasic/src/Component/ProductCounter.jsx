import React from 'react'
import { useState } from 'react'
function ProductCounter() {
  const [count ,setCount] = useState(0)
  const handleIncrement = ()=>{
    setCount((prev)=>{
      if (prev >= 10){
        return prev
      }
      return prev + 1
    })
  }
  const handleDecrement = () =>{
    setCount((prev) =>{ 
      if (prev === 0){
        return prev 
      }
      return prev - 1
    })
  }
  return (
    <div className='counter'>
      <button type="button" onClick={handleIncrement}>Increment</button>
      {count}
      <button type="button" onClick={handleDecrement}>Decrement</button>
    </div>
  )
}

export default ProductCounter
