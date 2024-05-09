import Footer from "../Sections/Footer";
import ProductBuy from "../Sections/ProductBuy";
import { useState, useEffect } from "react";
import axios from "axios";
import { HeaderLogin, HeaderAnonymous } from '../Sections/Header.js';


function Product() {

  const [isLogged, setIsLogged] = useState(false);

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

  return (
    <>
      <div className="relative h-full w-full bg-slate-950">
        {isLogged ? <HeaderAnonymous /> : <HeaderLogin />}
        <ProductBuy/>
        <Footer />
      </div>
    </>
  );
}

export default Product;