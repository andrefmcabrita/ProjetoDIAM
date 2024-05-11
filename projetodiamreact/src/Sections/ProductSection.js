import SingleProduct from '../Components/SingleProduct';
import ProductCard from '../Components/ProductCard';
import axios from 'axios';
import { useState, useEffect } from 'react';
import React from 'react';
import ProductSubmitSell from '../Components/ProductSubmitSell';

function Product() {
    return (
        <main className='mx-auto py-16 flex flex-row row-auto justify-around content-center'>
            <div className='grid grid-cols-1 gap-4 mx-12 h-80 w-fit'>
                <ProductSubmitSell data='Product 1' />
            </div>
        </main>
    );
}


export default Product;