import React from 'react'
import Container from '../Container/Container'
import { useNavigate } from 'react-router'

const Error = () => {
  const navigate = useNavigate()
  const handel = () => {
    navigate('/')
  }

  return (
    <div>
      <Container>
        <div className="text-center">
          <figure>
            <img src="../error-404.png" alt="" className="mx-auto" />
          </figure>
          <h1 className="text-3xl font-bold">page not found go back </h1>

          <button
            onClick={handel}
            className="px-8 py-4 bg-black text-white font-bold"
          >
            Back
          </button>
        </div>
      </Container>
    </div>
  )
}

export default Error
