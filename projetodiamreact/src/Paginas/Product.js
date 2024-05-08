import Header from "../Sub-Components/Header";
import Footer from "../Sub-Components/Footer";
import DropDown from "../Components/DropDown";
import axios from "axios";
import { useState, useEffect } from "react";

function Products() {
  return (
    <>
      <div className="relative h-full w-full bg-slate-950">
        <Header />
        <DropDown />
        <Footer />
      </div>
    </>
  );
}

export default Products;