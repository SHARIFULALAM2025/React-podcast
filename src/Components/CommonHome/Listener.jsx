import React, { useState } from 'react';
import { FaRegArrowAltCircleLeft } from 'react-icons/fa'
import { FaRegArrowAltCircleRight } from 'react-icons/fa'
import { FaRegStar } from 'react-icons/fa6'


const Listener = ({ users }) => {
  const [currentPage, setCurrentPage] = useState(1)
  const itemPerPage = 3;
  const handelNext = () => {
    if (currentPage + itemPerPage <users.length) {
      setCurrentPage(currentPage+itemPerPage)
    }
  }
  const handelPrev = () => {
   if (currentPage - itemPerPage >=0) {
    setCurrentPage(currentPage -itemPerPage)
   }
 }
  const Star = () => {
    return (
      <span className="flex gap-3 text-yellow-500">
        {Array.from({ length: 5 }).map((_, index) => (
          <FaRegStar key={index}></FaRegStar>
        ))}
      </span>
    )
  }

  return (
    <section className="mt-20">
      <div className="flex justify-between items-center">
        <div className="space-y-3">
          <h2 className="text-3xl font-bold">What our listeners say</h2>
          <p className="text-base font-semibold">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mus cras
            lacus tellus morbi viverra suspendisse ornare. Sit volutpat,
            volutpat ut netus malesuada enim penatibus non aliquet.
          </p>
        </div>
        <div className="flex gap-5">
          <FaRegArrowAltCircleLeft
            onClick={handelPrev}
            className="w-12 h-12 hover:bg-green-600 rounded-full"
          ></FaRegArrowAltCircleLeft>
          <FaRegArrowAltCircleRight
            onClick={handelNext}
            className="w-12 h-12 hover:bg-green-600 rounded-full"
          ></FaRegArrowAltCircleRight>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 mt-16">
        {users
          .slice(currentPage, currentPage + itemPerPage)
          .map(({ id, img, Name, des }, index) => (
            <div key={id || index}>
              <div className="flex items-center gap-5">
                <figure>
                  <img src={img} alt="" />
                </figure>
                <div className="">
                  <h1 className="">{Name}</h1>
                  <p>{Star()}</p>
                </div>
              </div>
              <p className="">
                {currentPage+ index + 1}. {des}
              </p>
            </div>
          ))}
      </div>
    </section>
  )
}

export default Listener;