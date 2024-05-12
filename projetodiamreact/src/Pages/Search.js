import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

import Content from '../Sections/HomeContent.js';
import { HeaderLoggedIn, HeaderAnonymous } from '../Sections/Header.js';
import Footer from '../Sections/Footer.js';

function Search() {

  const [isLogged, setIsLogged] = useState(false);
  const [search, setSearch] = useState('');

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

  const getSearchFromUrl = () => {
    const url = window.location.href;
    const search = url.split('/').slice(-1);
    setSearch(search);
  }

  useEffect( () => {
    getSearchFromUrl();
    isUserLoggedIn();
  }, []);
  
  return (
    <>
      <div title='Header' className="relative h-full w-full bg-slate-950">
        {isLogged ? <HeaderLoggedIn /> : <HeaderAnonymous />}
      </div>
      <div title='Main' className="relative h-full w-full bg-slate-950">
        <Content filter={search} />
      </div>
      <div title='Footer' className="relative h-full w-full bg-slate-950">
        <Footer />
      </div>
    </>
  );
}

export default Search;
