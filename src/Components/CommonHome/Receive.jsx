import React from 'react';

const Receive = () => {
    return (
      <div className="bg-[#503AE7] flex justify-center items-center h-[16rem] mt-20 relative">
        <div className="space-y-3">
          <h1 className="text-white text-3xl">Receive new episodes in your inbox.</h1>
          <form>
            <input
              type="email"
              name=""
              id=""
              placeholder="Enter your email"
              className="px-12 py-3  bg-[rgba(244,242,255,1)] outline-none"
            />
            <button type="submit" className="px-8 text-white py-3 bg-green-600">
              Subscribe
            </button>
          </form>
          <div className="absolute   left-0 right-0 -bottom-[3.59rem] ">
            <img src="./Vector12.png" alt="" className="w-full object-cover" />
          </div>
          <div className="absolute top-10   left-10 bg-white flex justify-center items-center  rounded-full p-2">
            <img src="./img7.png" alt="" className="w-14 h-16 -rotate-45" />
            <div className="rounded-full bg-green-700 absolute -top-4 flex justify-center items-center p-[.4rem]">
              <span className="text-white text-[.70rem]">+1</span>
            </div>
          </div>
          <div className="absolute bottom-10   right-10 bg-white flex justify-center items-center  rounded-full p-2">
            <img src="./img7.png" alt="" className="w-10 h-12 rotate-45" />
            <div className="rounded-full bg-green-700 absolute -top-4 flex justify-center items-center p-[.4rem]">
              <span className="text-white text-[.70rem]">+1</span>
            </div>

          </div>
        </div>
      </div>
    )
};

export default Receive;