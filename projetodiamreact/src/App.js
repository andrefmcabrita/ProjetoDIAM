import { BrowserRouter as Router, Route, Routes } from "react-router-dom"
import React from "react"
import Home from "./Pages/Home.js"
import Product from "./Pages/Product.js"
import Profile from "./Pages/Profile.js"
import CreateProduct from "./Pages/CreateProduct.js"
import Store from "./Pages/Store.js"
import Search from "./Pages/Search.js"
import UpdateProduct from "./Pages/UpdateProduct.js"
import Carrinho from "./Pages/Carrinho.js"

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/product/:id" element={<Product />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/" element={<Home />} />
                <Route path="/createproduct" element={<CreateProduct />} />
                <Route path="/store" element={<Store />} />
                <Route path="/search/:search" element={< Search />} />
                <Route path="/updateproduct/:id" element={< UpdateProduct />} />
                <Route path="/cart/" element={< Carrinho />} />
            </Routes>
        </Router>
    )
}

export default App
