import React from 'react';
import { data } from './Datafile';

const Logo = () => {

    return (
      <section className='grid grid-cols-2 space-y-3 md:grid-cols-5 items-center mt-20'>
        {data.map(({ id, img, title }, index) => (
          <div key={id || index}>
            <div className='flex gap-3 items-center'>
              {img && (
                <figure>
                  <img src={img}></img>
                </figure>
              )}
              {title && <h1>{title}</h1>}
            </div>
          </div>
        ))}
      </section>
    )
};

export default Logo;