import React, { useState } from 'react'
import { useNavigate } from 'react-router'

const Category = ({ PodcastData }) => {
  const [data, setData] = useState(PodcastData)
  const [Button, setButton] = useState('All Podcasts')
  const navigate = useNavigate()
  const handelNavigate = () => {
    navigate('/SingleEpisode')
  }

  const handelCategory = (category) => {
    if (category === 'All Podcasts') {
      setData(PodcastData)
    } else if (category === 'Startup') {
      setData(PodcastData.filter((item) => item.category === 'Startup'))
    } else if (category === 'Marketing') {
      setData(PodcastData.filter((item) => item.category === 'Marketing'))
    } else if (category === 'Business') {
      setData(PodcastData.filter((item) => item.category === 'Business'))
    } else if (category === 'Meeting') {
      setData(PodcastData.filter((item) => item.category === 'Meeting'))
    } else {
      setData(PodcastData.filter((item) => item.category === 'product'))
    }
    setButton(category)
  }
  return (
    <section className="mt-20 space-y-6">
      <h1 className="text-2xl font-bold">All Podcasts</h1>
      <div className="space-x-4">
        <button
          onClick={() => handelCategory('All Podcasts')}
          className={`px-16 py-5 ${
            Button === 'All Podcasts' ? 'bg-amber-200  border-pink-500' : ''
          } border border-gray-200 shadow-md `}
        >
          All Podcasts
        </button>
        <button
          onClick={() => handelCategory('Startup')}
          className={`px-16 py-5 border ${
            Button === 'Startup' ? 'bg-amber-200 border-pink-500' : ''
          } border-gray-200 shadow-md `}
        >
          Startup
        </button>
        <button
          onClick={() => handelCategory('Marketing')}
          className={`px-16 py-5 border ${
            Button === 'Marketing' ? 'bg-amber-200 border-pink-500' : ''
          } border-gray-200 shadow-md `}
        >
          Marketing
        </button>
        <button
          onClick={() => handelCategory('Business')}
          className={`px-16 py-5 border ${
            Button === 'Business' ? 'bg-amber-200 border-pink-500' : ''
          } border-gray-200 shadow-md `}
        >
          Business
        </button>
        <button
          onClick={() => handelCategory('Meeting')}
          className={`px-16 py-5 border ${
            Button === 'Meeting' ? 'bg-amber-200 border-pink-500' : ''
          } border-gray-200 shadow-md `}
        >
          Meeting
        </button>
        <button
          onClick={() => handelCategory('product')}
          className={`px-16 py-5 border ${
            Button === 'product' ? 'bg-amber-200 border-pink-500' : ''
          } border-gray-200 shadow-md `}
        >
          product
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 ">
        {data.map(({ id, img, Name, des }, index) => (
          <div key={id || index} className="space-y-4 border p-3">
            <img src={img} alt="" className="w-full" />
            <h1 className="">{Name}</h1>
            <p className="">{des}</p>
            <div className="flex gap-2 items-center">
              <figure>
                <img src="./audio.png" alt="" className="w-5 h-5 " />
              </figure>
              <button onClick={handelNavigate} className="text-red-600">
                Listen Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Category
