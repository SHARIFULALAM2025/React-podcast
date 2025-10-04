import React from 'react';

const PodcastView = () => {
    return (
      <div className="grid md:grid-cols-3 grid-cols-1 items-center gap-8 text-[rgba(20,20,43,1)]">
        <div className="space-y-5">
          <figure>
            <img src="./Icon(7).png" alt="" />
          </figure>
          <h1 className="font-bold text-xl">500+ Podcast</h1>
          <p className="">
            Apparently we had reached a great height in the atmosphere, for the
            sky was a dead black, and the stars had ceased to twinkle.{' '}
          </p>
        </div>
        <div className="space-y-5">
          <figure>
            <img src="./Icon(8).png" alt="" />
          </figure>
          <h1 className="font-bold text-xl">24M Views</h1>
          <p className="">
            Apparently we had reached a great height in the atmosphere, for the
            sky was a dead black, and the stars had ceased to twinkle.{' '}
          </p>
        </div>
        <div className="space-y-5">
          <figure>
            <img src="./Icon(9).png" alt="" />
          </figure>
          <h1 className="font-bold text-xl">600k Subs</h1>
          <p className="">
            Apparently we had reached a great height in the atmosphere, for the
            sky was a dead black, and the stars had ceased to twinkle.{' '}
          </p>
        </div>
      </div>
    )
};

export default PodcastView;