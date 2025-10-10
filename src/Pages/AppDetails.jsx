import React from 'react';
import { useParams } from 'react-router';
import useApps from '../Hooks/useApps';
import RatingChart from '../Components/RatingChart';
import AppDetailsCard from '../Components/AppDetailsCard';
import LoaderSpinner from '../Components/LoaderSpinner';

const AppDetails = () => {
    const {id} = useParams();
    const [apps,loading] = useApps();
    if(loading)return <LoaderSpinner></LoaderSpinner>
    const appDetails = apps.find(app => app.id === Number(id))
    const {description} = appDetails;
    return (
        <div className='max-w-[1400px] mx-auto my-8 space-y-10'>
           
           {/* App Details Card */}
          <AppDetailsCard key={appDetails.id} appDetails={appDetails}></AppDetailsCard>

          {/* Rating Chart  */}
          <hr className='text-gray-300 my-10' />
           <RatingChart key={appDetails.downloads} appDetails={appDetails}></RatingChart>

           {/* Description */}
          <div className='p-2 md:px-0 lg:px-0'>
            <h1 className='text-2xl font-semibold my-3'>Description</h1>
             <p className='text-gray-400 '>
            {description}                                              
           </p>
          </div>
        </div>
    );
};

export default AppDetails;