import PocketMoney from "./pocketMoney";
import { useState } from "react";
const ParentMoney = (props) =>{
    const [Money , setMoney] = useState(100)

    function handleCry(){
        setMoney(Money + 100)
    }
    return (
        <>
            <PocketMoney child ={props.name} money = {Money} handle = {handleCry}/>

        </>
    )
}

export default ParentMoney;