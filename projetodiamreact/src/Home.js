import React, { useState, useEffect } from 'react';
import axios from 'axios';

import Content from './Sections/Content.js';
import { HeaderLoggedIn, HeaderAnonymous } from './Sections/Header.js';
import Footer from './Sections/Footer.js';
import ProductSection from './Sections/ProductSection.js';

function Home() {

  const [isLogged, setIsLogged] = useState(false);
  const [view, setView] = useState('home'); // ['home', 'product', 'cart', 'checkout', 'profile', 'store']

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

  useEffect(() => {
    isUserLoggedIn();
  }, []);

  const handleStateChange = (newState) => {
    setView(newState);
  }

  return (
    <>
      <div title='Header' className="relative h-full w-full bg-slate-950">
        {isLogged ? <HeaderLoggedIn section={view} change={handleStateChange} /> : <HeaderAnonymous />}
      </div>
      <div title='Main' className="relative h-full w-full bg-slate-950">
        if (view === 'home') {
          <Content />
        } else if (view === 'product') {
          <ProductSection />
        }
      </div>
      <div title='Footer' className="relative h-full w-full bg-slate-950">
        <Footer />
      </div>
    </>
  );
}

export default Home;
