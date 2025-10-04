import React from 'react';

const Host2 = () => {
    return (
      <div className="md:flex justify-between items-center mt-16">
        <div className="space-y-5">
          <h1 className="text-black font-semibold text-2xl md:text-[3.5rem]">
            A small story about a big dream —
          </h1>
          <h2 className="text-[1rem] text-gray-800 ">
            Apparently we had reached a great height in the atmosphere, for the
            sky was a dead black, and the stars had ceased to twinkle. By the
            same illusion which lifts the horizon
          </h2>
          <p className="text-[1rem] text-gray-800">
            Apparently we had reached a great height in the atmosphere, for the
            sky was a dead black, and
          </p>
        </div>
        <div className="relative">
          <figure>
            {' '}
            <img src="./Host2.png" alt="" className="" />
          </figure>
          <div className="absolute p-2 bg-[rgba(80,58,231,1)] -bottom-4 md:-left-5">
            <img src="./Host4.png" alt="" className="w-32 h-8" />
          </div>
        </div>
      </div>
    )
};

export default Host2;