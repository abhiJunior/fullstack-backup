import { useState } from "react";

const Like = () =>{
    console.log("rederred")
    let normal_count = 100;
    const [count , setCount] = useState(100)
    function handleClick(){
        normal_count += 1
        setCount(count + 1)
        console.log("normal_count", normal_count)
        console.log("count",count)
    }

    return (
        <>
            <h1>Like Component</h1>
            <button type="button" onClick={handleClick}>Like</button>
            <span>{count}</span>
        </>
    )
}

export default Like;