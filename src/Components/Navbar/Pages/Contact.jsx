import React from 'react';
import Container from '../../Container/Container';
import { data } from '../../CommonHome/Datafile';
import { FaTwitter } from 'react-icons/fa6'
import { BsFacebook } from 'react-icons/bs'
import { FaLinkedin } from 'react-icons/fa6'
const Contact = () => {
  const sliceData = data.slice(1, 5)
  const handel = (e) => {
    e.preventDefault()

}

    return (
      <div className="">
        <Container>
          <div className="">
            <h1 className="text-3xl font-bold text-red-700">
              Interested in collaborating? Please fill the form below.
            </h1>
          </div>
          {/* Subscribe */}
          <div className="md:flex  md:gap-9">
            <fieldset className="border-2 border-blue-700 p-3 shadow-lg bg-emerald-600 rounded-lg shadow-black">
              <legend className="border p-1 shadow rounded-lg text-green-500  bg-black">
                Contact Form
              </legend>
              <form action="">
                <label>Enter Your Name :</label>
                <input
                  required
                  type="text"
                  placeholder="Enter Your Name ..."
                  className="w-full p-3 bg-[rgba(244,242,255,1)]"
                />
                <label>Enter Your Email ID :</label>
                <input
                  required
                  type="email"
                  placeholder="Enter Your Email ..."
                  className="w-full p-3 bg-[rgba(244,242,255,1)]"
                />
                <label>Query </label>
                <input
                  type="text"
                  placeholder="Query Related ..."
                  className="w-full p-3 bg-[rgba(244,242,255,1)]"
                />
                <h1>Message: </h1>
                <textarea
                  name=""
                  id=""
                  rows="8"
                  className="bg-[rgba(244,242,255,1)] w-full p-1"
                  placeholder="Enter your message ........."
                ></textarea>
              </form>
            </fieldset>
            <div className="">
              <h1 className="">Subscribe</h1>
              <div className="grid md:grid-cols-2 md:gap-8">
                {sliceData.map((item, index) => (
                  <div key={index}>
                    <div className="flex items-center gap-2">
                      <figure>
                        <img src={item.img} alt="" className="" />
                      </figure>
                      <h1 className="">{item.title}</h1>
                    </div>
                  </div>
                ))}
              </div>
              <div className="space-y-4">
                <h1 className="">Social Site</h1>
                <BsFacebook></BsFacebook>
                <FaTwitter></FaTwitter>
                <FaLinkedin></FaLinkedin>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-center mt-4">
            <button
              onSubmit={handel}
              type="submit"
              className="px-6 py-3 bg-[rgba(80,58,231,1)] hover:bg-amber-300 hover:text-red-700 text-white font-bold shadow-lg shadow-black"
            >
              Contact Now
            </button>
          </div>
        </Container>
      </div>
    )
};

export default Contact;