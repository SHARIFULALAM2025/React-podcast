import React from 'react';

const PodcastBanner = () => {
    return (
      <section className="bg-[url('./podcast2.png')] h-[36.678rem] bg-cover flex justify-center items-center">
        <div className="text-white space-y-6 p-12 bg-[rgba(80,58,231,1)] border-l-9 border-l-[rgba(26,217,147,1)]">
          <span>Featured</span>
          <h1 className="">
            A UX Case Study on Creating a Studious Environment{' '}
          </h1>
          <p className="">
            Apparently we had reached a great height in the atmosphere, for the
            sky was a dead black, <br></br>and the stars had ceased to twinkle. By the
            same illusion which lifts the horizon
          </p>
          <div className="flex gap-2 items-center">
            <figure>
              <img src="./audio.png" alt="" className="w-5 h-5 bg-green-600" />
            </figure>
            <a href="" className="">
              Listen Now
            </a>
          </div>
        </div>
      </section>
    )
};

export default PodcastBanner;