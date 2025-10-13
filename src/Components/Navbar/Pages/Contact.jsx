import React, { useState } from 'react'
import Container from '../../Container/Container'
import { data } from '../../CommonHome/Datafile'
import { FaTwitter } from 'react-icons/fa6'
import { BsFacebook } from 'react-icons/bs'
import { FaLinkedin } from 'react-icons/fa6'
import { toast, ToastContainer } from 'react-toastify'
const Contact = () => {
  const sliceData = data.slice(1, 5)
  // easy way.............
  // const handel = (e) => {
  //   e.preventDefault()
  //   const data1 = e.target.name.value;
  //   const data2=e.target.email.value
  //   const data3 = e.target.Query.value;
  //   const data4=e.target.Message.value
  //   console.log(data1, data2, data3, data4)

  // }

  const [Name, setName] = useState('')
  const [Email, setEmail] = useState('')
  const [Query, setQuery] = useState('')
  const [Message, setMessage] = useState('')
  const [submittedData, setSubmittedData] = useState([])
const [editIndex,setEditIndex]=useState(null)

console.log(submittedData)

  const handel = (e) => {
    e.preventDefault()
    const newData = {
      Name,
      Email,
      Query,
      Message,
    }
    if (editIndex !== null) {
      const updateData = [...submittedData]
      updateData[editIndex]=newData
      setSubmittedData(updateData)
      setEditIndex(null)
      toast.success(" Data Update successfully")

    } else {
       toast.success('Form Submitted successfully .')
       setSubmittedData([...submittedData, newData])
    }

    setName('');
    setEmail('');
    setQuery('');
    setMessage('')
  }

  const handelEdit = (index) => {
    const data = submittedData[index]
    setName(data.Name);
    setEmail(data.Email);
    setQuery(data.Query);
    setMessage(data.Message)
    setEditIndex(index)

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
            {/*1 .  onSubmit={handel} */}
            <form onSubmit={handel}>
              <label>Enter Your Name :</label>
              <input
                onChange={(e) => setName(e.target.value)}
                value={Name}
                required
                type="text"
                placeholder="Enter Your Name ..."
                className="w-full p-3 bg-[rgba(244,242,255,1)]"
              />
              <label>Enter Your Email ID :</label>
              <input
                onChange={(e) => setEmail(e.target.value)}
                required
                value={Email}
                type="email"
                placeholder="Enter Your Email ..."
                className="w-full p-3 bg-[rgba(244,242,255,1)]"
              />
              <label>Query </label>
              <input
                onChange={(e) => setQuery(e.target.value)}
                type="text"
                value={Query}
                placeholder="Query Related ..."
                className="w-full p-3 bg-[rgba(244,242,255,1)]"
              />
              <h1>Message: </h1>
              <textarea
                onChange={(e) => setMessage(e.target.value)}
                value={Message}
                id=""
                rows="8"
                className="bg-[rgba(244,242,255,1)] w-full p-1"
                placeholder="Enter your message ........."
              ></textarea>
              <div className="flex items-center justify-center mt-4">
                <div className="space-x-12">
                  <button
                    type="submit"
                    className="px-6 py-3 bg-[rgba(80,58,231,1)] hover:bg-amber-300 hover:text-red-700 text-white font-bold shadow-lg shadow-black"
                  >
                    Contact Now
                  </button>
                </div>
              </div>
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
          <ToastContainer
            position="top-center"
            autoClose={2000}
          ></ToastContainer>
        </div>
        <div className="">
          {submittedData.map((item, index) => (
            <div key={index}>
              <h1 className="">{item.Name}</h1>
              <h1 className="">{item.Email}</h1>
              <h1 className="">{item.Query}</h1>
              <h1 className="">{item.Message}</h1>
              <div className="">
                {' '}
                <button
                  onClick={() => handelEdit(index)}
                  type="button"
                  className="px-6 py-3 bg-[rgba(80,58,231,1)] hover:bg-amber-300 hover:text-red-700 text-white font-bold shadow-lg shadow-black"
                >
                  Edit
                </button>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </div>
  )
}

export default Contact
