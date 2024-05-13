import React from 'react';
import { HeaderLoggedIn, HeaderAnonymous } from "../Sections/Header";
import Footer from "../Sections/Footer";
import { useState, useEffect } from "react";
import axios from "axios";
import CartProductCard from '../Components/CartProductCard';

const Carrinho = () => {
  const [isLogged, setIsLogged] = useState(false);
  const [products, setProducts] = useState([]);
  const URL_POST = 'http://localhost:8000/api/products/cart/';

  const isUserLoggedIn = async () => {
    try {
      const response = await axios.get('http://127.0.0.1:8000/api/user/');
      if (response.data.isLogged) {
        setIsLogged(true);
      }
    } catch (error) {
      console.error(error);
    }
  }

  let csrftoken;

  try {
    csrftoken = document.cookie
      .split("; ")
      .find((row) => row.startsWith("csrftoken="))
      .split("=")[1];
  } catch (error) {
    console.error(error);
  }

  const getCartProducts = async () => {
    try {
      let formData = new FormData();
      formData.append('cart', localStorage.getItem('carrinho'));
      axios.post(URL_POST, formData, { headers: { "X-CSRFToken": csrftoken, } }).then((response) => {
        setProducts(response.data);
      }).catch((error) => {
        console.error(error);
      });
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    isUserLoggedIn();
    getCartProducts();
  }, []);

  return (
    <>
      <div title='Header' className="relative h-full w-full bg-slate-950">
        {isLogged ? <HeaderLoggedIn /> : <HeaderAnonymous />}
      </div>
      <div title='Main' className="py-16 px-8 flex relative h-auto w-full bg-slate-950 justify-center">
        <div className="flex flex-col items-center justify-center">
          <h1 className="text-4xl font-bold text-white">Carrinho</h1>
          <div className="grid grid-cols-6 gap-4 mx-32 py-12">
            {products.map((product) => (
              <>
                <CartProductCard data={product} />
              </>
            ))}
          </div>
        </div>
      </div>
      <div title='Footer' className="relative h-full w-full bg-slate-950">
        <Footer />
      </div>
    </>);
};

export default Carrinho;