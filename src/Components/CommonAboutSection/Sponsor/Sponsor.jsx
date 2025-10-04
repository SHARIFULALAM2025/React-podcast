import React, { useState } from 'react';

const Sponsor = () => {
    const [Color, setColor] = useState(0);
    const Sponsors = [
      { id: 1, img: './Vector(9).png', Name: 'Logoipsum' },
      { id: 2, img: './Vector(10).png', Name: 'Logoipsum' },
      { id: 3, img: './img1.png', Name: 'Logoipsum' },
      { id: 4, img: './Vector(11).png', Name: 'Logoipsum' },
      { id: 5, img: './Vector(12).png', Name: 'Logoipsum' },
      { id: 6, img1: 'Become a Sponsor', Name: 'Contact Now' },
    ]

    return (
      <div className='mt-10'>
        <h1 className="text-3xl font-bold">Our Sponsors</h1>
        <div className="grid md:grid-cols-3 grid-cols-1 mt-5 gap-3">
          {Sponsors.map((item, index) => (
            <div
              key={item.id || index}
              onClick={() => setColor(index)}
              className={` ${
                Color === index
                  ? 'bg-[rgba(80,58,231,1)]  text-white'
                  : 'bg-[rgba(244,242,255,1)]'
              }  px-12 py-24 flex justify-center  items-center`}
            >
              <figure className="flex items-center gap-4">
                {item.img && <img src={item.img}></img>}
                <h1 className="">{item.img1}</h1>
                {item.img1 && <h1 src={item.img1}></h1>}
              </figure>
              <h1 className="text-xs">{item.Name}</h1>
            </div>
          ))}
        </div>
      </div>
    )
};

export default Sponsor;