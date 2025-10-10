import React from "react";
import { NavLink } from "react-router";
import { FaGithub } from "react-icons/fa";
import logoPng from "../assets/logo.png";
import { IoHomeOutline } from "react-icons/io5";
import { GrAppsRounded } from "react-icons/gr";
import { MdInstallDesktop } from "react-icons/md";

const Navbar = () => {
  return (
    <div className=" bg-base-100 shadow-sm px-2">
      <div className="navbar max-w-[1400px] mx-auto px-0">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              <li>
                <NavLink to="/">
                  <IoHomeOutline /> Home
                </NavLink>
              </li>
              <li>
                <NavLink to="/apps">
                  <GrAppsRounded /> Apps{" "}
                </NavLink>
              </li>
              <li>
                <NavLink to="/installation">
                  <MdInstallDesktop /> My Installation{" "}
                </NavLink>
              </li>
            </ul>
          </div>
          <a className=" text-xl md:text-2xl flex items-center gap-2 font-semibold">
            {" "}
            <img
              className="h-8 md:h-10 md:block lg:block"
              src={logoPng}
              alt=""
            />
            <span className="bg-gradient-to-l from-[#9F62F2] to-[#632EE3] bg-clip-text text-transparent">
              HERO IO
            </span>
          </a>
        </div>
        <div className="navbar-center ">
          <ul className="menu menu-horizontal px-1 font-semibold hidden lg:flex">
            <li>
              <NavLink to="/">
                <IoHomeOutline /> Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/apps">
                <GrAppsRounded /> Apps{" "}
              </NavLink>
            </li>
            <li>
              <NavLink to="/installation">
                <MdInstallDesktop /> My Installation{" "}
              </NavLink>
            </li>
          </ul>
        </div>
        <div className="navbar-end">
          <a
            className="btn bg-gradient-to-l from-[#9F62F2] to-[#632EE3] text-white "
            href="https://github.com/dashboard"
          >
            <FaGithub></FaGithub> Contribute
          </a>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
