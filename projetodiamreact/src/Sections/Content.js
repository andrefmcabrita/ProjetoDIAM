import React, { useState, useEffect } from 'react';
import ProductCard from '../Components/ProductCard';

function Content() {
      
    const products = [
      { id: 1, name: 'Product 1', price: 10 },
      { id: 2, name: 'Product 2', price: 20 },
      { id: 3, name: 'Product 3', price: 30 },
      { id: 1, name: 'Product 1', price: 10 },
      { id: 2, name: 'Product 2', price: 20 },
      { id: 3, name: 'Product 3', price: 30 },
      { id: 1, name: 'Product 1', price: 10 },
      { id: 2, name: 'Product 2', price: 20 },
      { id: 3, name: 'Product 3', price: 30 },
      { id: 1, name: 'Product 1', price: 10 },
      { id: 2, name: 'Product 2', price: 20 },
      { id: 3, name: 'Product 3', price: 30 }
    ];
  
    return (
      <main className='mx-auto py-4 flex-col justify-center'>
        <p className="text-center text-3xl font-medium text-gray-50 sm:text-6xl py-8">Products</p>
        <div className="grid grid-cols-6 gap-4 mx-32">
          {products.map((product) => (
            <>
              <ProductCard data={product.name} />
            </>
          ))}
        </div>
      </main>
    );
  }

export default Content;