import React from 'react';
import logo from '../assets/logo.png'

const LoaderSpinner = () => {
    return (
        <div className=" my-18 flex items-center justify-center z-50">
            <img className='h-12 animate-spin' src={logo} alt="" /><p className='font-semibold text-3xl'>Loading....</p>
        </div>
    );
};

export default LoaderSpinner;