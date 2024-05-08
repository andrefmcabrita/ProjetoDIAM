import logo from './logo.svg';
import React, { useState, useEffect } from 'react';
import '../Sub-Components/Header.js';
import Header from '../Sub-Components/Header.js';
import ProductCard from '../Components/ProductCard.js';
import Footer from '../Sub-Components/Footer.js';
import DropDown from '../Components/DropDown.js';
import axios from 'axios';

function Home() {
  return (
    <>
      <div className="relative h-full w-full bg-slate-950">
        <Header />
        <DropDown />
        <Content />
        <Footer />
      </div>
    </>
  );
}
function Content() {
  const [currentUser, setCurrentUser] = useState('');

  useEffect(() => {
    try {
      getCurrentUser().then((response) => {
        setCurrentUser(response.response.data);
      });
    } catch (error) {
      console.error(error);
    }
  }, []);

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
      <h2>{currentUser}</h2>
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

function getCurrentUser() {
  return axios.get('http://127.0.0.1:8000/api/user/');
}

export default Home;
