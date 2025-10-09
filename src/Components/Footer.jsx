import React from 'react';
import logo from '../assets/logo.png'
import { FaGithub, FaLinkedin, FaSquareGithub, FaSquareTwitter } from 'react-icons/fa6';
import { FaFacebookSquare } from 'react-icons/fa';

const Footer = () => {
    return (
        <div>
            <footer className="footer footer-horizontal footer-center bg-black text-primary-content p-10 s">
  <aside>
    <div>
      <a className=" text-xl md:text-2xl flex items-center gap-2 font-semibold"> <img className='h-8 hidden md:block lg:block' src={logo}alt="" /><span className='bg-gradient-to-l from-[#9F62F2] to-[#632EE3] bg-clip-text text-transparent'>HERO IO</span></a>
    </div>
   <p className="font-bold">
  Developed with ❤️ by: Mohammad Abed
  <br />
</p>
<p className="font-semibold">
  I deliver the best web experiences — fast, responsive, and reliable.
</p>

    <p>Copyright © {new Date().getFullYear()} - All right reserved</p>
  </aside>
  <nav>
    <div className="grid grid-flow-col gap-4">
      
      <a className='text-3xl hover:scale-110' href='https://www.linkedin.com/feed/'
      target="_blank"
  rel="noopener noreferrer">
        <FaLinkedin />
      </a>
      <a className='text-3xl hover:scale-110' href='https://www.facebook.com/mdabed.azim' 
      target="_blank"
  rel="noopener noreferrer">
        <FaFacebookSquare />
      </a>
      <a className='text-3xl hover:scale-110' href='https://x.com/AbedazimReal'
      target="_blank"
  rel="noopener noreferrer">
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
  </nav>
</footer>
        </div>
    );
};

export default Footer;
