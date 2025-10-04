import React from 'react';
import Container from '../Container/Container'
const Footer = () => {
    return (
      <footer className="relative  mt-[12.5rem]">
        <div className="bg-[rgba(20,20,43,1)]  md:p-20">
          <Container>
            <div className="text-white grid grid-cols-2 gap-4 md:grid-cols-4 pt-[3.5rem] p-2 md:mt-8">
              <div className="">
                <a href="/" className="">
                  <h1 className="">podcast</h1>
                </a>
              </div>
              <div className="">
                <h1 className="">pages</h1>
                <ul className="space-y-2 pt-3">
                  <li>
                    <a href="/Home" className="">
                      Home
                    </a>
                  </li>
                  <li>
                    <a href="/Podcast" className="">
                      Podcast
                    </a>
                  </li>
                  <li>
                    <a href="/Blog" className="">
                      Blog
                    </a>
                  </li>
                  <li>
                    <a href="/Host" className="">
                      Host
                    </a>
                  </li>
                </ul>
              </div>
              <div className="">
                <h1 className="font-bold text-xl">Reach Us</h1>
                <div className="flex flex-col pt-3 space-y-2">
                  {' '}
                  <a href="/Contact" className="">
                    Contact
                  </a>
                  <a href="/About" className="">
                    About
                  </a>
                </div>
              </div>
              <div className="">
                <h1 className="font-bold text-xl">Subscribe</h1>
                <div className="space-y-6 pt-3">
                  <figure className="flex items-center gap-2">
                    <img src="./Icon.png" alt="" className="w-4 h-4" />
                    <h1 className="text-xs">Apple Podcast</h1>
                  </figure>
                  <figure className="flex items-center gap-2">
                    <img src="./Lines.png" alt="" className="w-4 h-4" />
                    <h1 className="text-xs">Google Podcast</h1>
                  </figure>
                  <figure className="flex gap-2 items-center">
                    <img src="./Cloud.png" alt="" className="w-4 h-4" />
                    <h1 className="text-xs">SOUNDCLOUD Podcast</h1>
                  </figure>
                  <figure className="flex gap-2 items-center">
                    <img src="./Vector.png" alt="" className="w-4 h-4" />
                    <h1 className="">Spotify</h1>
                  </figure>
                </div>
              </div>
            </div>
          </Container>
        </div>
        <div className=" bg-[#503AE7] text-2xl  text-center p-3 text-white">
          <small>© Copyright podcast 2025</small>
        </div>
        <div className="bg-[#503AE7] w-[80%]  -top-[3.5rem] md:-top-40 left-1/2 -translate-x-1/2 p-3 md:p-20  text-center absolute ">
          <h1 className="text-white text-base md:text-3xl font-bold">
            Our Sponsors
          </h1>
          <div className="grid justify-center space-x-6 md:pt-3 text-white">
            <div className="md:flex grid grid-cols-2 gap-2  md:gap-6">
              <figure className="flex items-center gap-4">
                <img src="./img5.png" alt="" className="w-3 h-3" />
                <h1 className="text-xs">Logoipsum</h1>
              </figure>
              <figure className="flex items-center gap-4">
                <img src="./img6.png" alt="" className="w-3 h-3" />
                <h1 className="text-xs">Logoipsum</h1>
              </figure>
              <div className="flex items-center gap-4">
                <img src="./img1.png" alt="" className="w-3 h-3" />
                <h1 className="text-xs">Logoipsum</h1>
              </div>
              <figure className="flex items-center gap-4">
                <img src="./img3.png" alt="" className="w-3 h-3" />
                <h1 className="text-xs">Logoipsum</h1>
              </figure>
              <figure className="flex items-center gap-4">
                <img src="./img2.png" alt="" className="w-3 h-3" />
                <h1 className="text-xs">Logoipsum</h1>
              </figure>
            </div>
          </div>
        </div>
      </footer>
    )
};

export default Footer;