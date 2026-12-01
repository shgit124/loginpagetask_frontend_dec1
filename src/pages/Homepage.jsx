import React, { useState } from 'react'
import { addSignup, signinApi } from '../services/allApi'

function Homepage() {

  const [isLogin, setIsLogin] = useState(true)

  const [signupData, setSignupData] = useState({
    username: '',
    email: '',
    password: ''
  })

  const [loginData, setLoginData] = useState({
    email: '',
    password: ''
  })

  const handleSignup = async (e) => {
    e.preventDefault()

    try {
      const result = await addSignup(signupData)

      console.log(result)

      alert('Signup successful!')

      setSignupData({
        username: '',
        email: '',
        password: ''
      })

      setIsLogin(true)

    } catch (err) {
      console.log(err)
      alert(err.response?.data?.message || 'Signup failed')
    }
  }

  const handleLogin = async (e) => {
    e.preventDefault()

    try {
      const result = await signinApi(loginData)

      console.log(result)

      alert('Login successful!')

    } catch (err) {
      console.log(err)
      alert(err.response?.data?.message || 'Login failed')
    }
  }

  return (
    <div className="container-fluid min-vh-100 d-flex justify-content-center align-items-center bg-light">

      <div className="row bg-white shadow-lg rounded-4 overflow-hidden"
        style={{ maxWidth: '900px', width: '100%' }}>

        {/* Left Section */}
        <div className="col-md-5 bg-primary text-white d-flex flex-column justify-content-center align-items-center p-5">

          <h1 className="fw-bold">Welcome!</h1>

          <p className="text-center mt-3">
            Manage your account with our secure platform.
          </p>

          <h5 className="mt-4">
            {isLogin ? "Don't have an account?" : "Already have an account?"}
          </h5>

          <button
            className="btn btn-outline-light mt-3 px-5"
            onClick={() => setIsLogin(!isLogin)}
          >
            {isLogin ? 'Sign Up' : 'Login'}
          </button>

        </div>

        {/* Right Section */}
        <div className="col-md-7 p-5">

          <h2 className="text-center text-primary fw-bold mb-4">
            {isLogin ? 'Login' : 'Create Account'}
          </h2>

          {isLogin ? (

            <form onSubmit={handleLogin}>

              <div className="mb-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="Enter email"
                  value={loginData.email}
                  onChange={(e) => setLoginData({
                    ...loginData,
                    email: e.target.value
                  })}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Password</label>
                <input
                  type="password"
                  className="form-control"
                  placeholder="Enter password"
                  value={loginData.password}
                  onChange={(e) => setLoginData({
                    ...loginData,
                    password: e.target.value
                  })}
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary w-100 py-2">
                Login
              </button>

            </form>

          ) : (

            <form onSubmit={handleSignup}>

              <div className="mb-3">
                <label className="form-label">Username</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter username"
                  value={signupData.username}
                  onChange={(e) => setSignupData({
                    ...signupData,
                    username: e.target.value
                  })}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="Enter email"
                  value={signupData.email}
                  onChange={(e) => setSignupData({
                    ...signupData,
                    email: e.target.value
                  })}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Password</label>
                <input
                  type="password"
                  className="form-control"
                  placeholder="Enter password"
                  value={signupData.password}
                  onChange={(e) => setSignupData({
                    ...signupData,
                    password: e.target.value
                  })}
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary w-100 py-2">
                Sign Up
              </button>

            </form>

          )}

        </div>

      </div>

    </div>
  )
}

export default Homepage