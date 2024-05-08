import BigProductCard from '../Components/BigProductCard';
import axios from 'axios';
import { useState, useEffect } from 'react';
import React from 'react';

function productBuy(){
    return(
        <div //className="relative h-full w-full bg-slate-950"
        calssname='absolute right-1/4 top-1/2 transform flex flex-col h-32 w-32 items-center justify-center overflow-hidden rounded-xl border border-gray-800 bg-gradient-to-r from-black to-gray-950 px-4 py-4 shadow-2xl'
        >
            <BigProductCard/>
        </div>
    );
}

export default productBuy;