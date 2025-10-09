import React from 'react';
import Banner from '../Components/Banner';
import useApps from '../Hooks/useApps';
import LoaderSpinner from '../Components/LoaderSpinner';
import AppsCard from '../Components/AppsCard';
import { NavLink } from 'react-router';
import { IoMdTrendingUp } from 'react-icons/io';

const Home = () => {
    const [apps,loading] = useApps()
    const application = apps.slice(0,8);
    
    return (
        <div className='my-5 flex flex-col justify-center'>
            <div>
                <Banner></Banner>
            </div>
            <div className='p-3'> 
                <h1 className='flex items-center justify-center text-3xl font-bold text-center mt-6 '>Trending Apps  <span className='-rotate-10 ml-3 text-[#9F62F2]'><IoMdTrendingUp /></span></h1>
                <p className='text-gray-500 text-center my-4'>Explore All Trending Apps on the Market developed by us</p>
            </div>
            {
                loading ? (<div><LoaderSpinner></LoaderSpinner></div> ) : (
                    <div className='p-4 max-w-[1400px] grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mx-auto'>
                        {
                          application.map(app => <AppsCard key={app.id} app={app}></AppsCard>)
                        }
                    </div>
                )
            }
            <NavLink to="/apps" 
            className="btn bg-gradient-to-l from-[#9F62F2] to-[#632EE3] text-white w-fit mx-auto mt-5 px-8 hover:scale-110 ">Show All</NavLink>
        </div>
    );
};

export default Home;