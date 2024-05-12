import React, { useState } from "react";

function ProductDetails(data) {

    const URL_OPTIONS = "http://127.0.0.1:8000/api/product/<int:product>";

    const [product, setProduct] = useState({
        name: data.name,
        description: "This is a product description. It should be a little longer than the name of the product.",
        category: "Categoria",
        price: "10",
        seller: "Jorge"
    });

    /*const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [category, setCategory] = useState("");
    const [price, setPrice] = useState("");
    const [stock, setStock] = useState("");
    const [link, setLink] = useState("");
    const [seller, setSeller] = useState("");*/

    return (
        <>
            <div className="w-1/2 flex flex-col justify-left">
                <div>
                    <div className="text-left pt-0 px-2 flex flex-row justify-between">
                        <p className="text-2xl font-bold text-gray-50 sm:text-2xl py-2">{data.data}</p>
                        <p className="text-2xl font-medium text-gray-50 sm:text-1xl py-2">{product.price}€</p>
                    </div>
                    <div className=" pb-8 px-2">
                        <p className="text-xs font-medium text-gray-50 sm:text-xs py-2">{product.category}</p>
                        <p className="font-medium text-base text-gray-50 sm:text-sm py-2">{product.description}</p>
                    </div>
                    <div className="flex flex-row text-center items-center py-2">
                        <p className="text-2xl font-semibold text-gray-50 sm:text-1xl py-2 mx-2">Sold by:</p>
                        <p className="text-2xl font-medium text-gray-50 sm:text-1xl py-2">{product.seller}</p>
                    </div>
                </div>
                <div className="flex flex-row text-center py-2">
                    <button className='transition-background whitespace-nowrap inline-flex h-10 items-center justify-center rounded-md border border-gray-800 bg-gradient-to-r from-gray-100 via-[#c7d2fe] to-[#8678f9] bg-[length:200%_200%] bg-[0%_0%] px-6 font-medium text-gray-950 duration-500 hover:bg-[100%_200%] focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 focus:ring-offset-gray-50'>Add to Cart</button>
                </div>
            </div>
        </>
    );
}

export default ProductDetails;