import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function UserUpdateDetails(data) {
  const URL_OPTIONS = "http://localhost:8000/api/user/update/";

  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [genero, setGenero] = useState("");
  const [data_nascimento, setDataNascimento] = useState("");
  const [telefone, setTelefone] = useState("");
  const [email, setEmail] = useState("");
  const [foto, setFoto] = useState("");
  const [endereco, setEndereco] = useState("");
  const [cidade, setCidade] = useState("");
  const [pais, setPais] = useState("");
  const [codigo_postal, setCodigoPostal] = useState("");
  const [user, setUser] = useState(null);
  const [image, setImage] = useState(null);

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

  try {
    console.log(user.username);
  } catch (error) {
    console.error(error);
  }

  const handleImageChange = (e) => {
    setImage(URL.createObjectURL(e.target.files[0]));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you can handle the submission of the image
    console.log(image);
  };

  const handleUpdateUser = async () => {
    try {
      let formData = new FormData();
      formData.append("name", name);
      formData.append("password", password);
      formData.append("email", email);
      formData.append("genero", genero);
      formData.append("data_nascimento", data_nascimento);
      formData.append("telefone", telefone);
      formData.append("foto", foto);
      formData.append("endereco", endereco);
      formData.append("cidade", cidade);
      formData.append("pais", pais);
      formData.append("codigo_postal", codigo_postal);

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
              defaultValue={user ? user.username : data.data.name}
              onChange={(e) => setName(e.target.value)}
              className="bg-gray-700 border-gray-6000 placeholder-gray-400 text-white focus:ring-blue-500 focus:border-blue-500 rounded-md px-2 py-1 w-1/2 mx-1"
            />
          </div>
          <div className="text-left pt-0 px-2 flex flex-row justify-between">
            <input
              type="text"
              id="genero"
              name="genero"
              placeholder="Genero"
              defaultValue={data.data.genero}
              onChange={(e) => setGenero(e.target.value)}
              className="bg-gray-700 border-gray-600 placeholder-gray-400 text-white focus:ring-blue-500 focus:border-blue-500 rounded-md px-2 py-1 w-1/2 mx-1"
            />
          </div>
          <div className="text-left pt-0 px-2 flex flex-row justify-between">

            <input
              type="date"
              id="data_nascimento"
              name="data_nascimento"
              placeholder="Data de Nascimento"
              defaultValue={data.data.data_nascimento}
              onChange={(e) => setDataNascimento(e.target.value)}
              className="bg-gray-700 border-gray-600 placeholder-gray-400 text-white focus:ring-blue-500 focus:border-blue-500 rounded-md px-2 py-1 w-1/2 mx-1"
            />
          </div>
          <div className="text-left pt-0 px-2 flex flex-row justify-between">
            <input
              type="number"
              id="telefone"
              name="telefone"
              placeholder="Telefone"
              defaultValue={data.data.telefone}
              onChange={(e) => setTelefone(e.target.value)}
              className="bg-gray-700 border-gray-600 placeholder-gray-400 text-white focus:ring-blue-500 focus:border-blue-500 rounded-md px-2 py-1 w-1/2 mx-1"
            />
          </div>
          <div className="text-left pt-0 px-2 flex flex-row justify-between">
          </div>
          <div className="text-left pt-0 px-2 flex flex-row justify-between">
            <input
              type="text"
              id="endereco"
              name="endereco"
              placeholder="Endereco"
              defaultValue={data.data.endereco}
              onChange={(e) => setEndereco(e.target.value)}
              className="bg-gray-700 border-gray-600 placeholder-gray-400 text-white focus:ring-blue-500 focus:border-blue-500 rounded-md px-2 py-1 w-1/2 mx-1"
            />
          </div>
          <div className="text-left pt-0 px-2 flex flex-row justify-between">

            <input
              type="text"
              id="cidade"
              name="cidade"
              placeholder="Cidade"
              defaultValue={data.data.cidade}
              onChange={(e) => setCidade(e.target.value)}
              className="bg-gray-700 border-gray-600 placeholder-gray-400 text-white focus:ring-blue-500 focus:border-blue-500 rounded-md px-2 py-1 w-1/2 mx-1"
            />
          </div>
          <div className="text-left pt-0 px-2 flex flex-row justify-between">
            <input
              type="text"
              id="pais"
              name="pais"
              placeholder="Pais"
              defaultValue={data.data.pais}
              onChange={(e) => setPais(e.target.value)}
              className="bg-gray-700 border-gray-600 placeholder-gray-400 text-white focus:ring-blue-500 focus:border-blue-500 rounded-md px-2 py-1 w-1/2 mx-1"
            />
          </div>
          <div className="text-left pt-0 px-2 flex flex-row justify-between">

            <input
              type="text"
              id="codigo_postal"
              name="codigo_postal"
              placeholder="Codigo Postal"
              defaultValue={data.data.codigo_postal}
              onChange={(e) => setCodigoPostal(e.target.value)}
              className="bg-gray-700 border-gray-600 placeholder-gray-400 text-white focus:ring-blue-500 focus:border-blue-500 rounded-md px-2 py-1 w-1/2 mx-1"
            />
          </div>
          <div className="flex flex-row text-center py-2">
            <Link to="/">
              <button
                onClick={handleUpdateUser}
                className="transition-background whitespace-nowrap inline-flex h-10 items-center justify-center rounded-md border border-gray-800 bg-gradient-to-r from-gray-100 via-[#c7d2fe] to-[#8678f9] bg-[length:200%_200%] bg-[0%_0%] px-6 font-medium text-gray-950 duration-500 hover:bg-[100%_200%] focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 focus:ring-offset-gray-50"
              >
                Atualizar Utilizador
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
              alt="User Image"
              className="w-72 h-auto object-cover rounded-md"
            />
          )}
          <button type="submit">Submeter Imagem</button>
        </form>
      </div>
    </>
  );
}

export default UserUpdateDetails;
