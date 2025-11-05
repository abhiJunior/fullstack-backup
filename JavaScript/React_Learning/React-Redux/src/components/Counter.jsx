import React from 'react'
import { useState } from 'react'
import {useSelector,useDispatch} from "react-redux"
import { increment,decrement } from '../../redux/slice/CounterSlice'
function Counter() {
    const count = useSelector((store)=>store.counterState.count)
    const dispatch = useDispatch()
    
    // const [count,setCount] = useState(0)
    const handleIncrement = ()=>{
        // setCount(count + 1)
        dispatch(increment())
    }
    const handleDecrement = ()=>{
        // setCount(count - 1)
        dispatch(decrement())
    }
  return (
    <div className='counter-container'>
        <button type="button" onClick={handleIncrement}>+</button>
        <span>{count}</span>
        <button type="button" onClick={handleDecrement}>-</button>
      
    </div>
  )
}

export default Counter
