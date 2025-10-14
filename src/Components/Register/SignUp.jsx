import { createUserWithEmailAndPassword, sendEmailVerification } from 'firebase/auth'
import React, { useState } from 'react'
import { auth } from '../Firebase/Firebase.init'
import { FaEye } from 'react-icons/fa'
import { FaEyeSlash } from 'react-icons/fa'
import { Link } from 'react-router'

const SignUp = () => {

  const [success, setSuccess] = useState(false)
  const [Error, setError] = useState('');
   const [eye, setEye] = useState(false)
  const handelPass = (e) => {
     e.preventDefault()
    setEye(!eye)
  }
  const formHandel = (e) => {
    e.preventDefault()

    const Email = e.target.email.value
    const Password = e.target.Password.value
    const terms = e.target.term.checked
    console.log(Email,Password, terms)

    // const RegCheck=/^[^\&@]+@[^&@]+\.[^\&@]+$/
    const RegCheck = /^[\w.-]+@[a-zA-Z\d.-]+\.[a-zA-Z]{3,}$/
    if (!RegCheck.test(Email)) {
      console.log('email not metch')
      setError('email at least  3 characters')

      return
    }
    const atLeastOneSmallChar = /^(?=.*[a-z]).+$/;
    const atLeastOneUpperChar = /^(?=.*[A-Z]).+$/;
    // const atLeastOneNumber = /^(?=.*\d).*&/;
    const atLeastOneSpacialSymbol = /^(?=.*[!@#$%^&*()_\-+={}[\]|\\:;"'<>,.?/~`]).+$/;
    const Length=/^.{8,}$/
    if (!atLeastOneSmallChar.test(Password)) {
      setError('password at least one small latter')
      return
    } else if (!atLeastOneUpperChar.test(Password)) {
      setError('password at least one upper latter')
      return
    } else if (!atLeastOneSpacialSymbol.test(Password)) {
      setError('password at least one spacial symbol')
      return
    } else if (!Length.test(Password)) {
      setError('password must be length 8 ')
      return
    }

    // console.log('register', Email, Password)
    setError('')
    setSuccess(false)
    if (!terms) {
      setError("please accept  term and condition")
      return
    }
    createUserWithEmailAndPassword(auth, Email, Password)
      .then((result) => {
        const users = result.user
        console.log(users)
        setSuccess(true)
        e.target.reset()
        sendEmailVerification(users)
          .then(() => {
          alert("please verify your email")
        })
      })
      .catch((error) => {
        setError(error.message)
      })
  }
  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content flex-col ">
        <h1 className="text-5xl font-bold">Sign Up now!</h1>
        <div className="card bg-base-100 w-full max-w-xs shrink-0 shadow-2xl">
          <div className="card-body">
            <form onSubmit={formHandel}>
              <fieldset className="fieldset">
                <label className="label">Email</label>
                <input
                  name="email"
                  type="email"
                  className="input"
                  placeholder="Email"
                />
                <label className="label">Password</label>
                <div className="relative">
                  {' '}
                  <input
                    name="Password"
                    type={`${eye ? 'text' : 'password'}`}
                    className="input"
                    placeholder="Password"
                  />
                  {eye ? (
                    <button
                      onClick={handelPass}
                      className="absolute top-3 right-2"
                    >
                      <FaEye className=""></FaEye>
                    </button>
                  ) : (
                    <button
                      onClick={handelPass}
                      className="absolute top-3 right-2"
                    >
                      <FaEyeSlash></FaEyeSlash>
                    </button>
                  )}
                </div>
                <div className="space-x-3">
                  <input
                    type="checkbox"
                    name="term"
                    defaultChecked
                    className="checkbox checkbox-success"
                  />
                  <label htmlFor="" className="">
                    Remember Me
                  </label>
                </div>
                <div>
                  <a className="link link-hover">Forgot password?</a>
                </div>
                <button type="submit" className="btn btn-neutral mt-4">
                  Register
                </button>
              </fieldset>
              {success && (
                <p className="text-green-700 font-bold text-2xl">
                  Account creation setSuccessfully
                </p>
              )}
              {Error && (
                <p className="text-red-700 font-bold text-2xl">{Error}</p>
              )}
            </form>
            <div className="">
              <h1 className="text-3xl font-bold">
                all ready have an account{' '}
                <Link to="/Login">
                  {' '}
                  <strong className="underline text-red-600 ">Log In</strong>
                </Link>{' '}
              </h1>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SignUp
