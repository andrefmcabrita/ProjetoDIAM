import logo from '../logo.svg';
import React, { useState, useEffect } from 'react';
import Content from '../Sub-Components/Content.js';
import '../Sub-Components/Header.js';
import Header from '../Sub-Components/Header.js';
import ProductCard from '../Components/ProductCard.js';
import Footer from '../Sub-Components/Footer.js';
import DropDown from '../Components/DropDown.js';
import axios from 'axios';

function Home() {

  useEffect(() => {
    document.title = "Market";
  }, []);

  return (
    <>
      <div className="relative h-full w-full bg-slate-950">
        <Header />
        <Content />
        <Footer />
      </div>
    </>
  );
}




export default Home;
