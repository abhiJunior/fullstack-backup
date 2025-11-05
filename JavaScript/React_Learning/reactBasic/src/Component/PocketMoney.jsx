const PocketMoney = (props)=>{

    return (
        <>  
            <h1>Child Cry</h1>
            <h2>{props.child} Baby</h2>
            <h2>{props.money}</h2>
            <button onClick={props.handle} type="button">CRY</button>
        </>
    )
}

export default PocketMoney;