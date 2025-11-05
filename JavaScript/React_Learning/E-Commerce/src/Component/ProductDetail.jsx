import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Basket from "./Basket";
function ProductDetail() {
  const [product, setProduct] = useState(null); // null means "not loaded yet"
  const { id } = useParams();

  async function fetchProductDetail() {
    const response = await fetch(`https://fakestoreapi.com/products/${id}`);
    const data = await response.json();
    setProduct(data);
  }

  useEffect(() => {
    fetchProductDetail();
  }, [id]); // id should be in dependency array

  return (
    <div className="p-5">
      <h1 className="text-red-600 font-bold">Product Detail Page</h1>

      {product ? (
        <div>
          <h2 className="text-lg font-semibold">{product.title}</h2>
          <img src={product.image} alt={product.title} className="w-40 my-4" />
          <p>{product.description}</p>
          <p className="font-bold">₹{product.price}</p>
        </div>
      ) : (
        <p>Loading product details...</p>
      )}
      <Basket/>
    </div>
  );
}

export default ProductDetail;
