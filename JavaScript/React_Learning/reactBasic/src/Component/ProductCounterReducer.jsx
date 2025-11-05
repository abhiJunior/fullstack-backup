import React, { useActionState, useReducer } from 'react'
const initial_State = {
    count : 0,
}

const reducer = (state,action)=>{
    switch(action.type) {
        case "Increment":{
            return {count : state.count + 1}
        }

        case "Decrement":{
            return {count : state.count - 1} 
        }

        default:{
            return state;
        }
    }
}

function ProductCounterReducer() {
    const [state,dispatch] = useReducer(reducer,initial_State)
    const handleDecrement = ()=>{

        dispatch({type:"Decrement"})

    }
    const handleIncrement = ()=>{
        dispatch({type:"Increment"})
    }
    return (
        <div className='reducer-counter'>
            <button type="button" onClick={handleIncrement}>Increment</button>
            {state.count}
            <button type="button" onClick={handleDecrement}>Decrement</button>
        </div>
    )
}

export default ProductCounterReducer
