import { HeaderLogin, HeaderAnonymous } from '../Sections/Header.js';
import Footer from "../Sections/Footer";
import { ProductBuy, ProductDescription } from "../Sections/ProductBuy";
import { useState, useEffect } from "react";
import axios from "axios";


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
        <body className="bg-slate-950">
          <ProductDescription />
        </body>
        <ProductBuy />
        <Footer />
      </div>
    </>
  );
}

export default Product;