import React, { useState } from 'react'
  import { toast, ToastContainer } from 'react-toastify'

const Recent2 = ({ users }) => {
  const data = users.find((item) => item.Episode)?.Episode || []

  const [show, setAllShow] = useState(false)
  const [page, setPage] = useState(0)
  const pageItem = 3
  // const showMessage = () => {
  //   return 'data not found .data coming  soon....'
  // }
  const Message = () => {
    if (page + pageItem > data.length) {
      // alert(showMessage())
      toast('data not found .data coming  soon....')
    }
  }
  const handel = () => {

    if (page + pageItem < data.length) {

      setPage(page + pageItem)

    }
    Message()

  }
  const handelButton = () => {
    setAllShow(!show)
  }
  const visibleData = show ? data : data.slice(page, page + pageItem)
  return (
    <div>
      <section>
        <div className="md:flex justify-between mt-10">
          <div>
            <h1 className="text-2xl font-bold">Recent Episodes</h1>
            <p className="text-base font-semibold">
              Apparently we had reached a great height in the atmosphere, for
              the sky was a dead black.
            </p>
          </div>
          <div className="md:space-x-4 flex-col flex gap-3">
            <button
              onClick={handelButton}
              className="px-12 py-4 md:px-24 md:py-8 text-white  bg-[#503AE7] hover:bg-green-700 hover:cursor-pointer"
            >
              See All Episiodes
            </button>

            <button
              onClick={handel}
              className="md:px-24 px-12 py-4 text-white md:py-8 bg-[#503AE7] hover:bg-green-700 hover:cursor-pointer"
            >
              See Episiodes
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 mt-10">
          {visibleData.map((item, index) => (
            <div key={item.id || index}>
              <img src={item.img} alt="" className="" />
              <h1 className="">{item.title}</h1>
              <p className="">
                {page + 1 + index}.{item.des}
              </p>
              <div className="flex gap-2 items-center">
                <figure>
                  <img src="./audio.png" alt="" className="w-5 h-5" />
                </figure>
                <a href="" className="">
                  Listen Now
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
      <ToastContainer></ToastContainer>
    </div>
  )
}

export default Recent2
