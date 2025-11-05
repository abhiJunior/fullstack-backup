import React,{Suspense} from 'react'
// import ProductList from './Component/ProductList'
import {Route,Routes,BrowserRouter} from 'react-router-dom'
// import ProductDetail from './Component/ProductDetail'
import Header from './Component/Header'
import CartProvider from './Context/cartContext'
const ProductList = React.lazy(()=>import("./Component/ProductList"))
const ProductDetail = React.lazy(()=> import("./Component/ProductDetail"))

function App() {
  return (
    <CartProvider>
        <h1 className='text-4xl text-purple-600 font-semibold flex justify-center'>E-Commerce</h1>
        <Header/>
        
          <Routes>
            <Route path='/' element= {<Suspense fallback={"Loading..."}><ProductList/></Suspense>}/>
            <Route path='/productdetail/:id' element={<Suspense fallback={"Loading...."}><ProductDetail/></Suspense>}/>
          </Routes>
      
      
    </CartProvider>
  )
}

export default App
