import React from 'react';

const Host1 = () => {
    return (
      <section className="md:flex justify-between items-center mt-20">
        <div className="">
          <figure>
            {' '}
            <img src="./Host3.png" alt="" className="" />
          </figure>
        </div>
        <div className="space-y-5">
          <h1 className="text-[rgba(80,58,231,1)] text-[2rem]">About The Host</h1>
          <h2 className="text-4xl font-bold">
            Hey there, I’m Andrew Jonson and welcome to my Podcast
          </h2>
          <p className="text-[1rem] text-gray-800">
            Apparently we had reached a great height in the atmosphere, for the
            sky was a dead black, and the stars had ceased to twinkle.{' '}
          </p>
          <button className=' px-6 py-4 bg-emerald-900 text-white'>Know More</button>
        </div>
      </section>
    )
};

export default Host1;