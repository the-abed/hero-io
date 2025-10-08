import React, { useState } from 'react';
import useApps from '../Hooks/useApps';
import AppsCard from '../Components/AppsCard';
import LoaderSpinner from '../Components/LoaderSpinner';
import { CiSearch } from 'react-icons/ci';


const Apps = () => {
     const [apps,loading] = useApps();
     const [search,setSearch] = useState(''); 
     const trim = search.trim().toLowerCase(); 
     const searchApps = trim ?
     apps.filter((app)=> app.title.toLowerCase().includes(trim)) : apps ;
  
     
    return (
        <div className=''>
            <div>
                <h1 className='text-3xl font-bold text-center mt-6 '>Trending Apps</h1>
                <p className='text-gray-500 text-center my-4'>Explore All Trending Apps on the Market developed by us</p>
            </div>
<div className='max-w-[1400px] mx-auto flex justify-between items-center mb-4 '>
    <h2 className='text-2xl font-semibold'>({apps.length})Apps Found</h2>
    <label className='input'>
        <input 
        value={search}
        onChange={e => setSearch(e.target.value)}
        type="search" name="" id="" placeholder="🔍 Search"/>
    </label>
</div>
            {
                loading ? (<LoaderSpinner></LoaderSpinner>) : (
                    <div className='max-w-[1400px] grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mx-auto my-5'>
                        {
                            searchApps.length <= 0 ? (<p className="text-gray-500 text-center mx-auto text-5xl">No Apps Found</p>) : (
                                
                         searchApps.map(app => <AppsCard key={app.id} app={app}></AppsCard>)
                       
                            )
                        }
                    </div>
                )
            }

        </div>
    );
};

export default Apps;