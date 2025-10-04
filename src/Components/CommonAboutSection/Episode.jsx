import React from 'react';

const Episode = () => {
    const data = [
      {
        id: 1,
        img: './man6.png',
        title: 'Ep 1: How to build a world-class business brand',
        des: 'Lorem ipsum at vero eos et accusam et justo duo dolores et ea rebum.',
      },
      {
        id: 2,
        img: './man5.png',
        title: 'Ep 2: Getting the first 100 customers for your business',
        des: 'Lorem ipsum at vero eos et accusam et justo duo dolores et ea rebum.',
      },
      {
        id: 3,
        img: './iag.png',
        title: 'Ep 3: Should I raise money for my startup, or not?',
        des: 'Lorem ipsum at vero eos et accusam et justo duo dolores et ea rebum.',
      },
    ]
    return (
      <div className="mt-10">
        <div className="space-y-3 mb-3">
          {' '}
          <h1 className="text-[2rem] font-bold">Recent Episodes</h1>
          <p className=" text-base font-semibold">
            Apparently we had reached a great height in the atmosphere, for the
            sky was a dead black.
          </p>
        </div>
        <div className="grid md:grid-cols-3 grid-cols-1 gap-3">
          {data.map((item, index) => (
            <div className="space-y-3" key={item.id || index}>
              <img src={item.img} alt={item.img} className="" />
              <h1 className="font-bold text-2xl">{item.title}</h1>
              <p className="font-semibold text-xs">{item.des}</p>
              <div className="flex gap-2 items-center">
                <figure>
                  <img
                    src="./audio.png"
                    alt=""
                    className="w-5 h-5 "
                  />
                </figure>
                <a href="" className="text-red-600">
                  Listen Now
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
};

export default Episode;