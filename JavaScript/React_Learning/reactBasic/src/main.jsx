import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Like from './Component/Like.jsx'
import ParentMoney from './Component/ParentMoney.jsx'
import store from './Component/Redux/Store.js'
import Counter from './Component/Counter.jsx'
import {Provider} from "react-redux"
createRoot(document.getElementById('root')).render(
  
    <Provider store = {store}>
        <App/>
    </Provider>
    
    
 
)
