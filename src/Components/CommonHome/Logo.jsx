import React from 'react';

const Logo = () => {
    const data = [
      { id: 1, title: 'podcast available on' },
      { id: 2, img: './Icon.png', title: 'Apple Podcast' },
      { id: 3, img: './Cloud.png', title: 'sound clound' },
      { id: 4, img: './Lines.png', title: 'google podcast' },
      { id: 5, img: './Vector.png', title: 'Spotify' },
    ]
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