import React from 'react';
import { FaFacebookSquare } from 'react-icons/fa'
import { FaTwitter } from 'react-icons/fa'
import { FaLinkedin } from 'react-icons/fa6'
const Meet = () => {
    return (
      <div className="mt-10 space-y-6">
        <h1 className="font-bold text-3xl">Meet Our Team </h1>
        <div className="grid md:grid-cols-4 grid-cols-1">
          <div className="space-y-2">
            <figure>
              <img src="./man1.png" alt="" className="" />
            </figure>
            <div className="space-y-1">
              <h1 className="">Jerome Bell</h1>
              <p className="">Founder & CEO</p>
            </div>
            <div className="flex gap-5">
              <FaFacebookSquare></FaFacebookSquare>
              <FaTwitter></FaTwitter>
              <FaLinkedin></FaLinkedin>
            </div>
          </div>
          <div className="space-y-2">
            <figure>
              <img src="./man2.png" alt="" className="" />
            </figure>
            <div className="space-y-1">
              <h1 className="">Robert Mill</h1>
              <p className="">Cofounder</p>
            </div>
            <div className="flex gap-5">
              <FaFacebookSquare></FaFacebookSquare>
              <FaTwitter></FaTwitter>
              <FaLinkedin></FaLinkedin>
            </div>
          </div>
          <div className="space-y-2">
            <figure>
              <img src="./man3.png" alt="" className="" />
            </figure>
            <div className="space-y-1">
              <h1 className="">Rehab Walls</h1>
              <p className="">Producer</p>
            </div>
            <div className="flex gap-5">
              <FaFacebookSquare></FaFacebookSquare>
              <FaTwitter></FaTwitter>
              <FaLinkedin></FaLinkedin>
            </div>
          </div>
          <div className="space-y-2">
            <figure>
              <img src="./man4.png" alt="" className="" />
            </figure>
            <div className="space-y-1">
              <h1 className="">Steve Winston</h1>
              <p className="">Editor</p>
            </div>
            <div className="flex gap-5">
              <FaFacebookSquare></FaFacebookSquare>
              <FaTwitter></FaTwitter>
              <FaLinkedin></FaLinkedin>
            </div>
          </div>
        </div>
      </div>
    )
};

export default Meet;