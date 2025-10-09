import React from 'react';
import appError from '../assets/App-Error.png'
import { Link } from 'react-router';

const AppError = () => {
    return (
       <div>
            
            <div className='flex flex-col my-5'>
                <img className='w-72 mx-auto' src={appError} alt="" />
                     <h1 className='text-3xl font-semibold text-center mt-5'>OOPS!! APP NOT FOUND</h1>
            <p className='text-gray-400 text-center'>The app you are looking for is not available.</p>
                 <div className='mx-auto my-6'>
                <Link className='btn bg-gradient-to-l from-[#9F62F2] to-[#632EE3] text-white  px-10 hover:scale-110' to="/">Go Back</Link>
            </div>
            </div>
           
           
            
        </div>
    );
};

export default AppError;