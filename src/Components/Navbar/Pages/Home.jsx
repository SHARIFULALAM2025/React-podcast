import React, { use } from 'react'
import Container from '../../Container/Container'
import Logo from '../../CommonHome/Logo'
import Banner from '../../CommonHome/Banner'
import Video from '../../CommonHome/Video'
import Receive from '../../CommonHome/Receive'
import Listener from '../../CommonHome/Listener.JSX'
import Recent2 from '../../CommonHome/Recent2'
// import { useLoaderData } from 'react-router';

const Home = ({ handelPromise }) => {
  const users = use(handelPromise)
  console.log(users)

  return (
    <div className="mt-10">
      <Container>
        <section className="md:flex  justify-between items-center">
          <div className="space-y-3">
            <h1 className=" text-[rgba(20,20,43,1)] font-bold text-5xl">
              Become The Hero Of Your Own Story
            </h1>
            <p className="text-xs text-[rgba(20,20,43,1)]  font-normal">
              Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam
              nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam
              erat.
            </p>
            <form>
              <input
                type="email"
                name=""
                id=""
                placeholder="Enter your email"
                className="px-12 py-3  bg-[rgba(244,242,255,1)] outline-none"
              />
              <button
                type="submit"
                className="px-8 text-white py-3 bg-[#503AE7]"
              >
                Subscribe
              </button>
            </form>
          </div>
          <div className="">
            <img src="./Audiotrack.png" alt="" />
          </div>
        </section>
        <Logo></Logo>
        <Banner></Banner>
        <Video></Video>
        <Listener users={users}></Listener>
        <Recent2 users={users}></Recent2>
        <Receive></Receive>
      </Container>
    </div>
  )
}

export default Home
