import React from "react";
import logo from "../assets/logo.png";
import { Link } from "react-router";

const LoaderSpinner = () => {
  return (
    <div className=" my-18 flex items-center justify-center z-50">
      <p className="font-semibold text-5xl flex">
        L{" "}
        <span>
          <img className="h-12 animate-spin mx-2" src={logo} alt="" />
        </span>{" "}
        ading <span className="animate-bounce">....</span>
      </p>
      
    </div>
  );
};

export default LoaderSpinner;
