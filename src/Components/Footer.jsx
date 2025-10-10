import React from "react";
import logo from "../assets/logo.png";
import {
  FaGithub,
  FaLinkedin,
  FaSquareGithub,
  FaSquareTwitter,
} from "react-icons/fa6";
import { FaFacebookSquare } from "react-icons/fa";

const Footer = () => {
  return (
    <div>
      <footer className="footer sm:footer-horizontal bg-neutral text-white p-10">
        <nav>
          <h6 className="footer-title">Services</h6>
          <a className="link link-hover">Branding</a>
          <a className="link link-hover">Design</a>
          <a className="link link-hover">Marketing</a>
          <a className="link link-hover">Advertisement</a>
        </nav>
        <nav>
          <h6 className="footer-title">Company</h6>
          <a className="link link-hover">About us</a>
          <a className="link link-hover">Contact</a>
          <a className="link link-hover">Jobs</a>
          <a className="link link-hover">Press kit</a>
        </nav>
        <nav>
          <h6 className="footer-title">Legal</h6>
          <a className="link link-hover">Terms of use</a>
          <a className="link link-hover">Privacy policy</a>
          <a className="link link-hover">Cookie policy</a>
        </nav>
        <aside>
          <div>
            <a className=" text-xl md:text-2xl flex items-center gap-2 font-semibold">
              {" "}
              <img className="h-8  md:block lg:block" src={logo} alt="" />
              <span className="bg-gradient-to-l from-[#9F62F2] to-[#632EE3] bg-clip-text text-transparent">
                HERO IO
              </span>
            </a>
          </div>
          <p className="font-bold my-2">
            Developed with ❤️ by: Mohammad Abed
            <br />
          </p>
          <p className="font-semibold mb-2">
            I deliver the best web experiences — fast, responsive, and reliable.
          </p>
          <div className="grid grid-flow-col gap-4 mb-2">
            <a
              className="text-3xl hover:scale-110"
              href="https://www.linkedin.com/feed/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedin />
            </a>
            <a
              className="text-3xl hover:scale-110"
              href="https://www.facebook.com/mdabed.azim"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaFacebookSquare />
            </a>
            <a
              className="text-3xl hover:scale-110"
              href="https://x.com/AbedazimReal"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaSquareTwitter />
            </a>
            <a
              href="https://github.com/the-abed"
              target="_blank"
              rel="noopener noreferrer"
              className="text-3xl hover:scale-110"
            >
              <FaSquareGithub />
            </a>
          </div>
          <p>Copyright © {new Date().getFullYear()} - All right reserved</p>
        </aside>
      </footer>
    </div>
  );
};

export default Footer;
