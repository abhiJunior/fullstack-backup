import ToDo from "./Component/ToDo";
import RegistrationForm from "./Component/RegistrationForm";
import LifeCycle from "./Component/LifeCycle";
import ProductCounter from "./Component/ProductCounter";
import ProductCounterReducer from "./Component/ProductCounterReducer";
import Counter from "./Component/CounterRedux"

const App = () =>{
  // const [Visibility , setVisibility] = useState(false)
  return (
    <>
      <div className="App">
        {/* {Visibility ?<LifeCycle/> : null}
        <input type="checkbox"  onChange={()=>{setVisibility(!Visibility)}} /> Set Visibility */}
        {/* <ProductCounter/> */}
        <Counter/>

      </div>
      
    </>
  )
}

export default App;
