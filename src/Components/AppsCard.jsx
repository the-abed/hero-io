import React from "react";
import { IoDownloadOutline } from "react-icons/io5";
import { FaStar } from "react-icons/fa6";
import { Link } from "react-router";

const AppsCard = ({ app }) => {
  const { title, description, category, ratingAvg, image, downloads, id } = app;

  return (
    <Link to={`/app-details/${id}`}>
      <div className="">
        <div className="card bg-base-100  shadow-sm hover:scale-110 ">
          <figure className="p-3 ">
            <img
              className="p-4 rounded-md bg-[#eaeadadc]"
              src={image}
              alt="Shoes"
            />
          </figure>
          <div className="px-3 space-y-2">
            <p className="line-clamp-1 font-semibold">
              {title}: <span>{category}</span>{" "}
            </p>

            <div className="card-actions justify-between mb-2">
              <div className="flex items-center text-sm font-semibold gap-1 text-[#00D390] bg-[#F1F5E8] p-0.5 rounded-sm">
                <IoDownloadOutline></IoDownloadOutline> {downloads}M
              </div>
              <div className="flex items-center text-sm font-semibold gap-1 text-[#FF8811] bg-[#FF881130] p-0.5 rounded-sm">
                <FaStar></FaStar> {ratingAvg}{" "}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default AppsCard;
