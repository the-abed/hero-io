import React, { useEffect, useState } from "react";
import { FaStar } from "react-icons/fa6";
import { PiDownloadSimpleBold } from "react-icons/pi";
import reviewPng from "../assets/review.png";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const AppDetailsCard = ({ appDetails }) => {
  const {
    title,
    category,
    companyName,
    reviews,
    size,
    ratingAvg,
    image,
    downloads,
  } = appDetails;
  const [install, setInstall] = useState(true);
  useEffect(() => {
    const existingList = JSON.parse(localStorage.getItem("install")) || [];
    const alreadyInstalled = existingList.some(
      (item) => item.id === appDetails.id
    );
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
    const existingList = JSON.parse(localStorage.getItem("install")) || [];
    const alreadyInstalled = existingList.some(
      (item) => item.id === appDetails.id
    );

    if (alreadyInstalled) {
      toast.warning("App is already installed!", { position: "top-center" });
    } else {
      const updatedList = [...existingList, appDetails];
      localStorage.setItem("install", JSON.stringify(updatedList));
      toast.success("App installed successfully!", { position: "top-center" });
      setInstall(false);
    }
  };

  return (
    <div
      id="parent-div"
      className="flex flex-col lg:flex-row gap-8 p-4 md:p-6 lg:p-8 items-center lg:items-start"
    >
      {/* Image Section */}
      <img
        className="w-52 h-52 sm:w-64 sm:h-64 lg:w-72 lg:h-72 bg-white drop-shadow-sm rounded-lg object-contain p-3"
        src={image}
        alt={title}
      />

      {/* Info Section */}
      <div className="w-full max-w-4xl">
        
        {/* Title + Developer */}
        <div className="space-y-2 text-center lg:text-left">
          <h2 className="text-2xl sm:text-3xl font-extrabold">
            {title}: <span className="text-gray-700">{category}</span>
          </h2>
          <p className="text-gray-500 text-sm sm:text-base">
            Developed by{" "}
            <span className="text-purple-500 font-medium">{companyName}</span>
          </p>
        </div>

        {/* horizontal line for dividing */}
        <hr className="border-gray-300 my-4 w-full" />

        {/* Stats Section */}
        <div className="flex flex-wrap justify-center lg:justify-start gap-6 sm:gap-10">

          {/* Downloads */}
          <div className="flex flex-col items-center bg-green-100 md:bg-transparent px-4 py-2 rounded-md">
            <PiDownloadSimpleBold className="text-4xl sm:text-5xl text-[#54CF68]" />
            <p className="text-gray-500 text-sm mt-1">Downloads</p>
            <h2 className="font-bold text-xl sm:text-3xl">{downloads}M</h2>
          </div>

          {/* Ratings */}
          <div className="flex flex-col items-center bg-amber-100 md:bg-transparent px-4 py-2 rounded-md">
            <FaStar className="text-4xl sm:text-5xl text-[#FF8811]" />
            <p className="text-gray-500 text-sm mt-1 flex gap-1">
              <span className="hidden md:inline">Average</span> Ratings
            </p>
            <h2 className="font-bold text-xl sm:text-3xl">{ratingAvg}M</h2>
          </div>

          {/* Reviews */}
          <div className="flex flex-col items-center bg-cyan-100 md:bg-transparent px-4 py-2 rounded-md">
            <img
              className="w-9 h-9 sm:w-12 sm:h-12"
              src={reviewPng}
              alt="Reviews"
            />
            <p className="text-gray-500 text-sm mt-1 flex gap-1">
              <span className="hidden md:inline">Total</span> Reviews
            </p>
            <h2 className="font-bold text-xl sm:text-3xl">{reviews}</h2>
          </div>
        </div>

        {/* Button */}
        <div className="flex justify-center lg:justify-start mt-6">
          <button
            onClick={handleInstall}
            disabled={!install}
            className={`px-6 py-2 rounded-lg text-white font-medium transition-all duration-200 ${
              install
                ? "bg-[#00D390] hover:bg-[#00b57c]"
                : "bg-[#00D390]/70 cursor-not-allowed"
            }`}
          >
            {install ? "Install Now" : "Installed"} ({size} MB)
          </button>
        </div>
      </div>

      <ToastContainer />
    </div>
  );
};

export default AppDetailsCard;
