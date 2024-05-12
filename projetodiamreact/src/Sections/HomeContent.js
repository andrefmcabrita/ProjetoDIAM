import React, { useState, useEffect } from 'react';
import ProductCard from '../Components/ProductCard';
import axios from 'axios';

function Content({filter = false}) {

  
    const URL_GET = 'http://localhost:8000/api/products/';
    if (filter) {
      URL_GET = 'http://localhost:8000/api/products/search/' + filter + '/';  
    }
  
    const [products, setProducts] = useState([]);

    useEffect(() => {
      axios.get(URL_GET)
        .then(response => {
          setProducts(response.data);
        })
        .catch(error => {
          console.log(error);
        });
    }
    , []);

    console.log(products);

    return (
      <main className='mx-auto py-4 flex-col justify-center'>
        <p className="text-center text-3xl font-medium text-gray-50 sm:text-6xl py-8">Products</p>
        <div className="grid grid-cols-6 gap-4 mx-32">
          {products.map((product) => (
            <>
              <ProductCard data={product} />
            </>
          ))}
        </div>
      </main>
    );
  }

export default Content;