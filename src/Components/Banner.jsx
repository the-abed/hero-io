import React from 'react';
import playStorePng from "../assets/playstore.png"
import appStorePng from "../assets/app-store.png"
import heroPng from '../assets/hero.png'

const Banner = () => {
    return (
        <div>
           <div className='text-center space-y-7 max-w-[1400px] mx-auto my-8'>
            <h1 className='font-bold text-6xl'>We Build <br />
                <span className=' bg-gradient-to-l from-[#9F62F2] to-[#632EE3] bg-clip-text text-transparent text-6xl'>Productive </span>Apps</h1>

                <p className='text-gray-500 w-full md:w-6xl mx-auto px-'>At HERO.IO, we craft innovative apps designed to make everyday life simpler, smarter, and more exciting.Our goal is to turn your ideas into digital experiences that truly make an impact.</p>
                <div className='flex gap-3 justify-center'>
                    <button className='btn flex font-bold'><img className='h-6' src={playStorePng} alt="" /><span>Google Play</span></button>
                <button className='btn flex font-bold'><img className='h-6' src={appStorePng} alt="" /><span>App Store</span></button>
                </div>
            </div> 
            <div>
                <img className='mx-auto w-[350px] md:w-fit' src={heroPng} alt="" />
                <div className='bg-gradient-to-l from-[#9F62F2] to-[#632EE3] p-12 w-screen'>
                    <h2 className='font-bold text-3xl text-white text-center'>Trusted by Millions, Built for You</h2>
                    <div className='flex flex-col md:flex-row justify-center items-center my-5 gap-6 md:gap-40'>
                        <div className='space-y-2'>
                            <p className='text-gray-300 text-center'>Total Downloads</p>
                        <h1 className='font-bold text-5xl text-white text-center'>29.6M</h1>
                        <p className='text-gray-300 text-center'>21% more than last month</p>
                        </div>
                        <div className='space-y-2'>
                            <p className='text-gray-300 text-center'>Total Downloads</p>
                        <h1 className='font-bold text-5xl text-white text-center'>29.6M</h1>
                        <p className='text-gray-300 text-center'>21% more than last month</p>
                        </div>
                        <div className='space-y-2'>
                            <p className='text-gray-300 text-center'>Total Downloads</p>
                        <h1 className='font-bold text-5xl text-white text-center'>29.6M</h1>
                        <p className='text-gray-300 text-center'>21% more than last month</p>
                        </div>
                       
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Banner;