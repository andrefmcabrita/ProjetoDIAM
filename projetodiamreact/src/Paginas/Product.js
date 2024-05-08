import Header from "../Sub-Components/Header";
import Footer from "../Sub-Components/Footer";
import DropDown from "../Components/DropDown";
import ProductBuy from "../Sub-Components/ProductBuy";
import HeaderLogin from "../Sub-Components/HeaderLogin";
import axios from "axios";
import { useState, useEffect } from "react";

function Products() {
  return (
    <>
      <div className="relative h-full w-full bg-slate-950">
        <HeaderLogin />
        <ProductBuy/>
        <Footer />
      </div>
    </>
  );
}

export default Products;