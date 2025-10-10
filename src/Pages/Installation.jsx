import React, { useEffect, useState } from 'react';
import img from "../assets/demo-app (1).webp"
import { GoDownload } from "react-icons/go";
import { FaStar } from 'react-icons/fa6';
import Swal from 'sweetalert2';

const Installation = () => {
    const [installed,setInstalled] = useState([])
    const [sort,setSort] = useState('')

    useEffect(()=>{
        const savedList = JSON.parse(localStorage.getItem('install'))
        if(savedList) setInstalled(savedList)
    },[])

    if (!installed.length) return <p className='my-10 font-bold text-5xl text-center'>No Apps Available</p>
      
    const sortApps = (()=>{
        if(sort === 'download-asc'){
            return [...installed].sort((a, b)=> a.downloads - b.downloads)
        }else if (sort === 'download-desc'){
            return [...installed].sort((a,b) => b.downloads - a.downloads)
        } else {
            return installed
        }
    }) ()

    const handleRemove = (id)=> {
        const existingList = JSON.parse(localStorage.getItem('install'))
        let updatedList = existingList.filter(p => p.id !== id)

        setInstalled(updatedList)
        localStorage.setItem('install', JSON.stringify(updatedList))
        Swal.fire({
  title: "Uninstalled App Successfully!",
  icon: "success",
  draggable: true
});
    }

    return (
        <div className='max-w-[1400px] mx-auto my-8 p-4'>

            <div>
             <h2 className='text-3xl md:text-5xl font-bold text-center'>Your Installed Apps ({installed.length}) </h2>
             <p className='text-center text-gray-400 my-3'>Explore All Trending Apps on the Market developed by us</p>

            <div className='flex justify-between'>
                <h2 className='text-2xl font-semibold'>{installed.length} Apps Found</h2>
                <label className='form-control w-fit max-w-xs'>
          <select
            className='select border-none'
            value={sort}
            onChange={e => setSort(e.target.value)}
          >
            <option value='none'>Sort by downloads</option>
            <option value='download-asc'>Low-&gt;High </option>
            <option value='download-desc'>High-&gt;Low</option>                                                                          
            
          </select>
        </label>
            </div>
                 
            </div>
           
            {
                sortApps.map(app => 
                     <div className='my-5'>
                
                <div className='flex  justify-between space-y-3 items-center  p-3 my-6 bg-white rounded-xl' >
                    <div className='flex gap-5'>
                        <img src={app.image} className=' h-20 rounded-lg bg-white' alt="" />
                        <div className='space-y-4'>
                             <h1 className='text-xl font-semibold'> {app.title}: {app.category} </h1>
                        <p className='flex gap-5'><span className='flex items-center gap-1 text-[#00D390] font-semibold '> <GoDownload></GoDownload> {app.downloads} </span> <span className='flex items-center gap-1 text-[#FF8811] font-semibold'><FaStar></FaStar> {app.ratingAvg} </span> <span className='text-gray-400'>{app.size} MB</span> </p>
                        </div>
                    </div>
                    <div className=''>
                       <button
                       onClick={()=>handleRemove(app.id)}
                        className='btn  bg-[#00D390] text-white'>Uninstall</button>
                    </div>
                </div>
             </div>
                )
            }
        </div>
    );
};

export default Installation;