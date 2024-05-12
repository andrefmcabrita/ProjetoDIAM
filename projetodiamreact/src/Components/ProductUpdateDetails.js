import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function ProductUpdateDetails(data) {
  const URL_OPTIONS = "http://localhost:8000/api/products/update/" + String(data.data.id) + "/";

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [link, setLink] = useState("");
  const [image, setImage] = useState(null);
  const [user, setUser] = useState(false);

  const isUserLoggedIn = async () => {
    try {
      const response = await axios.get('http://127.0.0.1:8000/api/user/');
      if (response.data.isLogged) {
        setUser(response.data.data);
      }
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    isUserLoggedIn();
  }, []);

  const handleImageChange = (e) => {
    setImage(URL.createObjectURL(e.target.files[0]));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you can handle the submission of the image
    console.log(image);
  };

  const handleProductSubmit = async () => {
    try {
      let formData = new FormData();
      formData.append("name", name);
      formData.append("description", description);
      formData.append("category", category);
      formData.append("price", price);
      formData.append("stock", stock);
      formData.append("link", link);
      formData.append("seller", user.id);
      formData.append("image", image);

      // Get the csrf token from the cookie
      const csrftoken = document.cookie
        .split("; ")
        .find((row) => row.startsWith("csrftoken="))
        .split("=")[1];

      console.log(csrftoken);

      const response = await axios.put(URL_OPTIONS, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          "X-CSRFToken": csrftoken,
        },
      });

    } catch (error) {
      console.error(error);
    }
  };

  return (
    <>
      <div className="w-1/2 flex flex-col justify-left">
        <div>
          <div className="text-left pt-0 px-2 flex flex-row justify-between">
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Name"
              defaultValue={data.data.nome}
              onChange={(e) => setName(e.target.value)}
              className="bg-gray-700 border-gray-6000 placeholder-gray-400 text-white focus:ring-blue-500 focus:border-blue-500 rounded-md px-2 py-1 w-1/2 mx-1"
            />
            <input
              type="text"
              id="category"
              name="category"
              placeholder="Category"
              defaultValue={data.data.categoria}
              onChange={(e) => setCategory(e.target.value)}
              className="bg-gray-700 border-gray-600 placeholder-gray-400 text-white focus:ring-blue-500 focus:border-blue-500 rounded-md px-2 py-1 w-1/2 mx-1"
            />
            <input
              type="number"
              id="price"
              name="price"
              placeholder="Preço"
              defaultValue={data.data.preco}
              onChange={(e) => setPrice(e.target.value)}
              className="bg-gray-700 border-gray-600 placeholder-gray-400 text-white focus:ring-blue-500 focus:border-blue-500 rounded-md px-2 py-1 w-1/2 mx-1"
            />
          </div>
          <div className=" pb-8 px-2 pt-4">
            <input
              type="text"
              id="description"
              name="desciption"
              placeholder="Description"
              defaultValue={data.data.descricao}
              onChange={(e) => setDescription(e.target.value)}
              className="bg-gray-700 border-gray-600 placeholder-gray-400 text-white focus:ring-blue-500 focus:border-blue-500 rounded-md px-2 py-1 w-1/2 mx-1"
            />
          </div>
          <div className="flex flex-row text-center items-center py-2">
            <p className="text-2xl font-semibold text-gray-50 sm:text-1xl py-2 mx-2">
              Sold by:
            </p>
            <p className="text-2xl font-medium text-gray-50 sm:text-1xl py-2">
              {user.username}
            </p>{" "}
            {/* Meter varivável global utilizador */}
          </div>
          <div className="flex flex-row text-center items-center py-2">
            <input
              type="text"
              id="link"
              name="link"
              placeholder="Link"
              defaultValue={data.data.link}
              onChange={(e) => setLink(e.target.value)}
              className="bg-gray-700 border-gray-600 placeholder-gray-400 text-white focus:ring-blue-500 focus:border-blue-500 rounded-md px-2 py-1 w-full mx-1"
            />
            <input
              type="number"
              id="stock"
              name="stock"
              placeholder="Stock"
              defaultValue={data.data.stock}
              onChange={(e) => setStock(e.target.value)}
              className="bg-gray-700 border-gray-600 placeholder-gray-400 text-white focus:ring-blue-500 focus:border-blue-500 rounded-md px-2 w-1/6 py-1 mx-1"
            />
          </div>
          <div className="flex flex-row text-center py-2">
            <Link to="/">
            <button
              onClick={handleProductSubmit}
              className="transition-background whitespace-nowrap inline-flex h-10 items-center justify-center rounded-md border border-gray-800 bg-gradient-to-r from-gray-100 via-[#c7d2fe] to-[#8678f9] bg-[length:200%_200%] bg-[0%_0%] px-6 font-medium text-gray-950 duration-500 hover:bg-[100%_200%] focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 focus:ring-offset-gray-50"
            >
              Atualizar Produto
            </button>
            </Link>
          </div>
        </div>
      </div>
      <div>
        <form onSubmit={handleSubmit}>
          <input className="color-red-500"
            type="file"
            accept="image/*"
            onChange={handleImageChange}
          />
          {image && (
            <img
              src={image}
              alt="Product"
              className="w-72 h-auto object-cover rounded-md"
            />
          )}
          <button type="submit">Submeter Imagem</button>
        </form>
      </div>
    </>
  );
}

export default ProductUpdateDetails;
