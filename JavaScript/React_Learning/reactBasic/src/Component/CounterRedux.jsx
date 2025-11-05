import {useSelector ,useDispatch} from "react-redux"; // to consume the value of store and reducer
// useSelector help us to read the property of state
// useDispatch is use to dispatch action 
import { increment,decrement } from "./Redux/Reducer";
const Counter = ()=>{
    const {count} = useSelector((state)=> state.counter)
    const dispatch = useDispatch();
    return (
        <>
            <h1>Counter Component</h1>
            <h2>{count}</h2>
            <button type="button" onClick={()=>dispatch(increment(2))}>increment</button>
            <button type="button" onClick={()=>dispatch(decrement(2))} >decrement</button>
        </>
    )
}

export default Counter;