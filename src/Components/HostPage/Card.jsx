import React from 'react';

const Card = () => {
    return (
      <section className='grid grid-cols-1 md:grid-cols-4 gap-4 mt-20'>
        <div className="p-5 bg-[rgba(80,58,231,1)] mt-12">
          <img
            src="./Host8.png"
            alt=""
            className="mx-auto
                "
          />
          <div className="flex flex-col mt-24 font-bold text-2xl text-white">
            <h1 className="">500+</h1>
            <h1 className="">Podcast</h1>
          </div>
        </div>
        <div className="p-5 bg-[rgba(80,58,231,1)]">
          <img
            src="./Host7.png"
            alt=""
            className="mx-auto
                "
          />
          <div className="flex flex-col mt-24 font-bold text-2xl text-white">
            <h1 className="">24M</h1>
            <h1 className="">views</h1>
          </div>
        </div>
        <div className="p-5 bg-[rgba(80,58,231,1)] mt-12">
          <img
            src="./Host6.png"
            alt=""
            className="mx-auto
                "
          />
          <div className="flex flex-col mt-24 font-bold text-2xl text-white">
            <h1 className="">600k</h1>
            <h1 className="">subscribes</h1>
          </div>
        </div>
        <div className="p-5 bg-[rgba(80,58,231,1)]">
          <img
            src="./Host5.png"
            alt=""
            className="mx-auto
                "
          />
          <div className="flex flex-col mt-24 font-bold text-2xl text-white">
            <h1 className="">24M</h1>
            <h1 className="">views</h1>
          </div>
        </div>
      </section>
    )
};

export default Card;