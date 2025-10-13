import React, { useState } from 'react'
import '../../App.css'

import { FaFacebookF } from 'react-icons/fa'
import { FaLinkedinIn } from 'react-icons/fa'
import { AiOutlineYoutube } from 'react-icons/ai'
import { FaBars } from 'react-icons/fa'
import { RxCross2 } from 'react-icons/rx'

import Container from '../Container/Container'
import { Link, NavLink } from 'react-router'
import { NavbarData } from './NavbarData/Data'
const Navbar = () => {
  const [toggle, setToggle] = useState(false)
  const mainNav = NavbarData.slice(1, 6);

  const handel = () => {
    setToggle(!toggle)
  }

  return (
    <div className="">
      <Container>
        <nav className="flex justify-between p-1 items-center">
          <Link to="/">
            <div className="flex items-center gap-3">
              <figure>
                <img src="/logo.png" alt="" className="w-6 h-6" />
              </figure>
              <h1 className="">
                {' '}
                <h1 className="text-2xl font-bold text-sky-700">
                  Podcast website
                </h1>
              </h1>
            </div>
          </Link>
          <div className="md:flex gap-5 items-center  hidden">
            <ul className="flex gap-3.5 navLink">
              {mainNav.map((item) => (
                <li className="font-semibold text-2xl" key={item.id}>
                  <NavLink to={item.path}>
                    {item.icon}
                    {item.name}
                  </NavLink>
                </li>
              ))}
            </ul>
            <div className="flex gap-2 items-center ">
              <a href="https://www.facebook.com/programmingHero/" className="">
                <FaFacebookF className="w-5 h-5  text-red-500"></FaFacebookF>
              </a>
              <a
                href="https://bd.linkedin.com/company/programminghero"
                className=""
              >
                {' '}
                <FaLinkedinIn className="w-5 h-5 text-red-500"></FaLinkedinIn>
              </a>

              <a href="https://www.youtube.com/c/ProgrammingHero" className="">
                {' '}
                <AiOutlineYoutube className="w-7 h-7 text-red-500">
                  {' '}
                </AiOutlineYoutube>
              </a>
            </div>
          </div>
          <div className="md:hidden ">
            <button onClick={handel} className="flex">
              {toggle ? (
                <RxCross2 className="w-8 h-8"></RxCross2>
              ) : (
                <FaBars className="w-8 h-8"></FaBars>
              )}
            </button>
          </div>
          {/* mobile device */}
          {toggle && (
            <div className="absolute md:hidden mt-[20rem] z-10  rounded-lg p-3 bg-black text-white ">
              <ul className="flex-col gap-3.5 navLink space-y-2">
                {NavbarData.map((item) => (
                  <li
                    className="font-semibold text-2xl hover:cursor-pointer"
                    key={item.id}
                  >
                    <NavLink to={item.path}>
                      {item.icon}
                      {item.name}
                    </NavLink>
                  </li>
                ))}
              </ul>
              <div className="flex gap-2 items-center mt-5 ">
                <a
                  href="https://www.facebook.com/programmingHero/"
                  className=""
                >
                  <FaFacebookF className="w-5 h-5  text-red-500"></FaFacebookF>
                </a>
                <a
                  href="https://bd.linkedin.com/company/programminghero"
                  className=""
                >
                  {' '}
                  <FaLinkedinIn className="w-5 h-5 text-red-500"></FaLinkedinIn>
                </a>

                <a
                  href="https://www.youtube.com/c/ProgrammingHero"
                  className=""
                >
                  {' '}
                  <AiOutlineYoutube className="w-7 h-7 text-red-500">
                    {' '}
                  </AiOutlineYoutube>
                </a>
              </div>
            </div>
          )}
        </nav>
      </Container>
    </div>
  )
}

export default Navbar
