import React, { useEffect, useState } from "react";
import img from "../assets/demo-app (1).webp";
import { GoDownload } from "react-icons/go";
import { FaStar } from "react-icons/fa6";
import Swal from "sweetalert2";
import { NavLink } from "react-router";

const Installation = () => {
  const [installed, setInstalled] = useState([]);
  const [sort, setSort] = useState("");

  useEffect(() => {
    const savedList = JSON.parse(localStorage.getItem("install"));
    if (savedList) setInstalled(savedList);
  }, []);

  if (!installed.length)
    return (
      <div  className="my-10  text-center space-y-3">
        <h2 className="font-bold text-5xl">No Apps Available</h2>
        <p className="text-gray-500 mb-4">
       Browse and install some awesome apps to see them here 🛒.
  </p>      
   <NavLink to="/apps" 
            className="btn bg-gradient-to-l from-[#9F62F2] to-[#632EE3] text-white w-fit mx-auto mt-5 px-8 hover:scale-110 ">Install Apps</NavLink>
      </div>
    );

  const sortApps = (() => {
    if (sort === "download-asc") {
      return [...installed].sort((a, b) => a.downloads - b.downloads);
    } else if (sort === "download-desc") {
      return [...installed].sort((a, b) => b.downloads - a.downloads);
    } else {
      return installed;
    }
  })();

  const handleRemove = (id) => {
    const existingList = JSON.parse(localStorage.getItem("install"));
    let updatedList = existingList.filter((p) => p.id !== id);

    setInstalled(updatedList);
    localStorage.setItem("install", JSON.stringify(updatedList));
    Swal.fire({
      title: " App Uninstalled Successfully!",
      icon: "success",
      draggable: true,
    });
  };

  return (
    <div className="max-w-[1400px] mx-auto my-8 p-4">
      <div>
        <h2 className="text-3xl md:text-5xl font-bold text-center">
          Your Installed Apps ({installed.length}){" "}
        </h2>
        <p className="text-center text-gray-400 my-3">
          Explore All Trending Apps on the Market developed by us
        </p>

        <div className="flex justify-between">
          <h2 className="text-2xl font-semibold">
            {installed.length} Apps Found
          </h2>
          <label className="form-control w-fit max-w-xs">
            <select
              className="select border-none"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="none">Sort by downloads</option>
              <option value="download-asc">Low-&gt;High </option>
              <option value="download-desc">High-&gt;Low</option>
            </select>
          </label>
        </div>
      </div>

      {sortApps.map((app) => (
        <div className="my-5">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 p-4 my-6 bg-white rounded-xl shadow-md">
            {/* Left Section */}
            <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
              <img
                src={app.image}
                alt={app.title}
                className="h-20 w-20 object-cover rounded-lg bg-white shadow-sm"
              />
              <div className="space-y-2">
                <h1 className="text-lg sm:text-xl font-semibold">
                  {app.title}:{" "}
                  <span className="text-gray-500">{app.category}</span>
                </h1>
                <p className="flex flex-wrap justify-center sm:justify-start gap-4 text-sm sm:text-base">
                  <span className="flex items-center gap-1 text-[#00D390] font-semibold">
                    <GoDownload /> {app.downloads}
                  </span>
                  <span className="flex items-center gap-1 text-[#FF8811] font-semibold">
                    <FaStar /> {app.ratingAvg}
                  </span>
                  <span className="text-gray-400">{app.size} MB</span>
                </p>
              </div>
            </div>

            {/* Right Section */}
            <div className="w-full sm:w-auto">
              <button
                onClick={() => handleRemove(app.id)}
                className="w-full sm:w-auto bg-[#00D390] hover:bg-[#00ba7b] text-white font-medium px-5 py-2 rounded-lg transition-all duration-200"
              >
                Uninstall
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Installation;
