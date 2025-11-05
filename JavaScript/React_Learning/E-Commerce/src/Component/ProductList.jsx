import React from 'react'
import { useState,useEffect } from 'react';
import ProductCard from './productCard'
import Basket from './Basket';
import { Link } from 'react-router-dom';
function ProductList() {
    const [products,setProducts] = useState([])
    async function fetchData() {
        await fetch('https://fakestoreapi.com/products')
                .then(response => response.json())
                .then(data => setProducts(data));
    }

    useEffect(()=>{
        fetchData()
    },[])

  return (
    <div>
      <h1 className='flex justify-start text-2xl text-red-500 p-3'>Product List</h1>
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 p-3'>
            {
                products.map((product)=>{
                    return <ProductCard key={product.id} product={product}/>
                })
            }
        </div>
        <Basket/>
    </div>
  )
}

export default ProductList
