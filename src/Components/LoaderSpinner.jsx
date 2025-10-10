import React from "react";
import logo from "../assets/logo.png";
import { Link } from "react-router";

const LoaderSpinner = () => {
  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-b from-gray-50 to-gray-100 z-50">
      <div className="flex flex-col items-center">
        <p className="font-extrabold text-5xl flex items-center text-gray-800 tracking-wide">
          L
          <span className="mx-3">
            <img
              src={logo}
              alt="Loading logo"
              className="h-14 w-14 animate-spin drop-shadow-lg"
            />
          </span>
          ading
          <span className="animate-bounce ml-1 text-green-600">...</span>
        </p>
        <p className="text-gray-500 mt-3 text-lg animate-pulse">
          Please wait, getting things ready ⚡
        </p>
      </div>
    </div>
  );
};

export default LoaderSpinner;
