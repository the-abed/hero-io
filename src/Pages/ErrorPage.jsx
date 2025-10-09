import React from 'react';
import errorImage from '../assets/error-404.png'
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import { Link } from 'react-router';

const ErrorPage = () => {
    return (
        <div className=' flex flex-col 
        justify-center'>
            <Navbar></Navbar>
            <div className='flex justify-center my-5'>
                <img src={errorImage} alt="" />
            </div>
            <h1 className='text-3xl font-semibold text-center'>Oops, page not found!</h1>
            <p className='text-gray-400 text-center'>The page you are looking for is not available.</p>
            <div className='mx-auto my-6'>
                <button className='btn bg-gradient-to-l from-[#9F62F2] to-[#632EE3] text-white  px-10 hover:scale-110'><Link to="/">Go Back</Link></button>
            </div>
            <Footer></Footer>
        </div>
    );
};

export default ErrorPage;