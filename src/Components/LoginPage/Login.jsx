import React, { useRef, useState } from 'react';
import Container from '../Container/Container';
import { Link } from 'react-router';
import { sendEmailVerification, signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../Firebase/Firebase.init';

const Login = () => {
  const emailRAF=useRef()
  const [error ,setError]=useState("")
  const handelData = (e) => {
    e.preventDefault();
    const Email = e.target.email.value;
    const Password = e.target.password.value
    console.log('this is form', Email, Password)
    setError("")
    signInWithEmailAndPassword(auth, Email, Password)
      .then(result => {
        const data = result.user;
        console.log(data);

      })
      .catch(error => {
      setError(error.message)

    })


  }
  const forgetPass = () => {
    const Email = emailRAF.current.value
    console.log('forget', Email)
    sendEmailVerification(auth, Email)
      .then(() => {
      alert("please check your email")
    })


  }
    return (
      <div>
        <Container>
          <div className="hero bg-base-200 min-h-screen">
            <div className="hero-content flex-col ">
              <h1 className="text-5xl font-bold">Login now!</h1>
              <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                <div className="card-body">
                  <form onSubmit={handelData}>
                    <fieldset className="fieldset">
                      <label className="label">Email</label>
                      <input
                        ref={emailRAF}
                        name="email"
                        type="email"
                        className="input"
                        placeholder="Email"
                      />
                      <label className="label">Password</label>
                      <input
                        name="password"
                        type="password"
                        className="input"
                        placeholder="Password"
                      />
                      <div onClick={forgetPass}>
                        <a className="link link-hover">Forgot password?</a>
                      </div>
                      <button type="submit" className="btn btn-neutral mt-4">
                        Login
                      </button>
                    </fieldset>
                  </form>
                  {error && <p className="text-3xl text-red-700">{error}</p>}
                </div>
              </div>
              {/* go to sign up page */}
              <div className="">
                <h1 className="text-3xl font-bold">
                  New to our website,please
                  <Link to="/SignUp">
                    {' '}
                    <strong className="underline text-red-600 ">Sign Up</strong>
                  </Link>{' '}
                </h1>
              </div>
            </div>
          </div>
        </Container>
      </div>
    )
};

export default Login;