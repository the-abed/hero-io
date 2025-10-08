import React from 'react';
import { useParams } from 'react-router';
import useApps from '../Hooks/useApps';
import { IoDownload } from 'react-icons/io5';
import { PiDownloadSimpleBold } from 'react-icons/pi';
import { FaStar } from 'react-icons/fa6';
import reviewPng from "../assets/review.png"

const AppDetails = () => {
    const {id} = useParams();
    const [apps,loading] = useApps();
    if(loading)return <p>Loading...</p>
    const appDetails = apps.find(app => app.id === Number(id))
    const { title, category,companyName,reviews
, description,size, ratingAvg, image, downloads } = appDetails;
    console.log(appDetails)
    console.log(id)
    return (
        <div className='max-w-[1400px] mx-auto my-8'>
           <div id='parent-div' className='flex gap-8'>
            <img className='w-[300px] h-[300px] bg-white drop-shadow-xl' src={image} alt="" />
            <div>
                <div className='space-y-6'>
                    <h2 className='text-3xl font-extrabold'>{title}:{category} </h2>
                    <p className='text-gray-500'>Developed by <span className='text-purple-500'>{companyName} </span></p>
                    </div>
                    <hr className='text-gray-300 my-5' />
                <div className='flex items-center space-y-8 gap-20 '>
                    <div className=' '><PiDownloadSimpleBold className="text-5xl text-[#54CF68]" />

                    <p className='text-gray-500'>Downloads</p>
                    <h2 className='font-bold text-2xl'>{downloads}M</h2>
                    </div>
                    <div className=''><FaStar className='text-5xl text-[#FF8811]'></FaStar>
                    <p className='text-gray-500'>Average Ratings</p>
                    <h2 className='font-bold text-2xl'>{ratingAvg }M</h2>
                    </div>
                    <div className=''><img src={reviewPng} alt="" />
                    <p className='text-gray-500'>Total Reviews</p>
                    <h2 className='font-bold text-2xl'>{reviews} </h2>
                    </div>
                   
                </div>
                <button className='btn bg-[#00D390] text-white'>Install Now ({size} MB)</button>
            </div>
           </div>
        </div>
    );
};

export default AppDetails;