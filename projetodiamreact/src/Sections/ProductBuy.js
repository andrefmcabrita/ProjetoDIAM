import BigProductCard from '../Components/BigProductCard';
import axios from 'axios';
import { useState, useEffect } from 'react';
import React from 'react';

function ProductDescription() {
    return (
        <main>
            <div className="flex flex-col items-start">
                <div title='Produto&Categoria'>
                    <p className="text-2xl font-medium text-gray-50 sm:text-2xl py-8">Product Name</p>
                </div>
                <div title='Preco'>
                    <p className="text-3xl font-medium text-gray-50 sm:text-1xl py-8">Preco</p>
                </div>
                <div title='Vendedor'>
                    <p className="text-3xl font-medium text-gray-50 sm:text-1xl py-2">Vendedor</p>
                </div>
            </div>
        </main>
    );
}

function ProductBuy() {
    return (
        <>

            <div //className="relative h-full w-full bg-slate-950"
                classname='fixed right-1/4 top-1/2 transform flex flex-col h-32 w-32 items-center justify-end overflow-hidden rounded-xl border border-gray-800 bg-gradient-to-r from-black to-gray-950 px-4 py-4 shadow-2xl'
            >
                <BigProductCard />
            </div>
            <div title='Preco&AvaliacaoMedia'>
                <p className="text-3xl font-medium text-gray-50 sm:text-1xl py-8">Preco</p>
                <p className="text-3xl font-medium text-gray-50 sm:text-1xl py-8">Avaliacao Media</p>
            </div>
        </>
    );
}

export { ProductBuy, ProductDescription };