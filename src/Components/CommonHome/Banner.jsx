import React from 'react';

const Banner = () => {
    return (
      <section className="md:flex justify-between items-center">
        <div className="space-y-5">
          <h1 className="text-3xl font-bold text-[rgba(20,20,43,1)] ">
            A podcast for makers and entrepreneurs
          </h1>
          <p className=" text-xs font-normal text-[rgba(20,20,43,1)] ">
            Apparently we had reached a great height in the atmosphere, for the
            sky was a dead black, and the stars had ceased to twinkle.{' '}
          </p>
        </div>
        <div className="flex justify-center items-center bg-[rgba(80,58,231,1)] p-7 mt-20">
          <img src="./Image(6).png" alt="" />
        </div>
      </section>
    )
};

export default Banner;