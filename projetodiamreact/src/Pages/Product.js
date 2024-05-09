import Footer from "../Sub-Components/Footer";
import ProductBuy from "../Sub-Components/ProductBuy";
import { useState, useEffect } from "react";

function Products() {
  return (
    <>
      <div className="relative h-full w-full bg-slate-950">
        <ProductBuy/>
        <Footer />
      </div>
    </>
  );
}

export default Products;