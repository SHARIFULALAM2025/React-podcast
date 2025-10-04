import React from 'react';
import { AiOutlineYoutube } from 'react-icons/ai'

const Video = () => {
    return (
      <section className="md:flex justify-between gap-6 items-center">
        <div className="mt-20 relative">
          <img src="./Image(7).png" alt="" />
          <button className="absolute right-0 top-[10rem] md:-right-6 md:top-[20rem] flex items-center px-12 py-4 gap-3 bg text-white bg-[rgba(80,58,231,1)]">
            <AiOutlineYoutube className='bg-green-800'></AiOutlineYoutube>350+ Videos
          </button>
        </div>
        <div className="space-y-5">
          <h1 className="text-3xl font-bold text-[rgba(20,20,43,1)] ">
            My origins on{' '}
            <span className="text-[rgba(80,58,231,1)] p-7">YouTube</span> in
            2008
          </h1>
          <p className=" text-xs font-normal text-[rgba(20,20,43,1)] ">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mus cras
            lacus tellus morbi viverra suspendisse ornare. Sit volutpat,
            volutpat ut netus malesuada enim penatibus non aliquet.
          </p>
        </div>
      </section>
    )
};

export default Video;