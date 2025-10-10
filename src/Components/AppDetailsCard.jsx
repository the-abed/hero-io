import React, { useEffect, useState } from 'react';
import { FaStar } from 'react-icons/fa6';
import { PiDownloadSimpleBold } from 'react-icons/pi';
import reviewPng from "../assets/review.png"
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { updateList } from '../utilities/localStorage';

const AppDetailsCard = ({appDetails}) => {
    const { title, category,companyName,reviews
,size, ratingAvg, image, downloads } = appDetails;
const [install,setInstall] = useState(true)
 useEffect(() => {
    const existingList = JSON.parse(localStorage.getItem("install")) || [];
    const alreadyInstalled = existingList.some(item => item.id === appDetails.id);
    if (alreadyInstalled) {
      setInstall(false); // disable button
    }
  }, [appDetails.id]);

 //   const handleAddToWishList = () => {
  //     const existingList = JSON.parse(localStorage.getItem('wishlist'))
  //     let updatedList = []
  //     if (existingList) {
  //       const isDuplicate = existingList.some(p => p.id === product.id)
  //       if (isDuplicate) return alert('Sorry vai')
  //       updatedList = [...existingList, product]
  //     } else {
  //       updatedList.push(product)
  //     }
  //     localStorage.setItem('wishlist', JSON.stringify(updatedList))
  //   }
const handleInstall = () => {
  const existingList = JSON.parse(localStorage.getItem('install')) || [];
  const alreadyInstalled = existingList.some(item => item.id === appDetails.id);

  if (alreadyInstalled) {
    toast.warning('App is already installed!', { position: 'top-center' });
  } else {
    const updatedList = [...existingList, appDetails];
    localStorage.setItem('install', JSON.stringify(updatedList));
    toast.success('App installed successfully!', { position: 'top-center' });
    setInstall(false)
  }
};


    return (
         <div id='parent-div' className='flex flex-col md:flex-row gap-8 '>
            <img className='w-[300px] h-[300px] bg-white drop-shadow-sm mx-auto md:m-0 p-3' src={image} alt="" />
            <div>
                <div className='space-y-5 text-center md:text-left'>
                    <h2 className='text-3xl font-extrabold'>{title}:{category} </h2>
                    <p className='text-gray-500'>Developed by <span className='text-purple-500'>{companyName} </span></p>
                    </div>
                    <hr className='text-gray-300 my-5 w-full md:w-[1065px]' />
                    <div className='flex space-y-8 gap-4 md:gap-20 justify-center md:justify-start'>
                    <div className='flex flex-col items-center  bg-green-100 px-4 rounded-md md:px-0 md:bg-transparent'><PiDownloadSimpleBold className="text-4xl md:text-5xl text-[#54CF68]" />

                    <p className='text-gray-500 text-sm'>Downloads</p>
                    <h2 className='font-bold md:text-3xl'>{downloads}M</h2>
                    </div>
                    <div className='flex flex-col items-center  px-4 rounded-md bg-amber-100 md:px-0 md:bg-transparent'><FaStar className='text-4xl md:text-5xl text-[#FF8811]'></FaStar>
                    <p className='text-gray-500 text-sm'>Average Ratings</p>
                    <h2 className='font-bold md:text-3xl'>{ratingAvg }M</h2>
                    </div>
                    <div className='flex flex-col items-center px-4 rounded-md bg-cyan-100 md:px-0 md:bg-transparent h-fit max-h-30'>
                      <img className='w-[36px] h-[36px] md:w-12 md:h-12' src={reviewPng} alt="" />
                    <p className='text-sm text-gray-500 '>Total Reviews</p>
                    <h2 className='font-bold md:text-3xl'>{reviews} </h2>
                    </div>
                   
                </div>
               <div className='flex justify-center md:justify-start'>
                <button
      onClick={handleInstall}
      disabled={!install}
      className={`btn text-white ${
        install ? "bg-[#00D390] hover:bg-[#00b57c]" : "bg-[#00D390] cursor-not-allowed"
      }`}
    >
      {install ? "Install Now" : "Installed"} ({size} MB)
    </button>
               </div>
            </div>
            <ToastContainer></ToastContainer>
           </div>
    );
};

export default AppDetailsCard;

 