import React, { useState } from 'react';
import './CSS/LoginSignup.css';
import { useNavigate } from 'react-router-dom';

const LoginSignup = () => {
  const [state, setState] = useState('login');
  const [fromData, setFormData] = useState({
    username: "",
    password: "",
    email: ""
  });

  const navigate = useNavigate();

  const changeHandler = (e) => {
    setFormData({ ...fromData, [e.target.name]: e.target.value });
  };

  const login = async () => {
    console.log("Login clicked", fromData);
    let responseData;
    await fetch('http://localhost:4000/login', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        "content-type": 'application/json'
      },
      body: JSON.stringify(fromData)
    }).then((resp) => resp.json()).then((data) => {
      responseData = data;
    });

    if (responseData.success) {
      localStorage.setItem('auth-token', responseData.token);
      alert("Login successful!");
      console.log("Navigating to home page...");
      navigate('/');
    } else {
      alert(responseData.error || "Login failed");
    }
  };

  const signup = async () => {
    console.log("Signup clicked", fromData);
    let responseData;
    await fetch('http://localhost:4000/signup', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        "content-type": 'application/json'
      },
      body: JSON.stringify(fromData)
    }).then((resp) => resp.json()).then((data) => {
      responseData = data;
    });

    if (responseData.success) {
      localStorage.setItem('auth-token', responseData.token);
      alert("Signup successful!");  // ✅ shows alert first
      console.log("Navigating to home page...");
      navigate('/');               // ✅ then redirects
    } else {
      alert(responseData.message || "Signup failed");
    }
  };

  return (
    <div className='loginsignup'>
      <form>
        <div className="loginsignup-container">
          <h1>{state}</h1>
          <div className="loginsignup-fields">
            {state === 'Sign Up' ? (
              <input
                type="text"
                name='username'
                onChange={changeHandler}
                value={fromData.username}
                placeholder='Your Name'
                required
              />
            ) : null}
            <input
              type="email"
              name='email'
              onChange={changeHandler}
              value={fromData.email}
              placeholder='Email Address'
              required
            />
            <input
              type="password"
              name='password'
              onChange={changeHandler}
              value={fromData.password}
              placeholder='Password'
              required
            />
          </div>

          <button
            type="button"
            onClick={() => {
              state === 'login' ? login() : signup();
            }}
          >
            Continue
          </button>

          {state === 'Sign Up' ? (
            <p className="loginsignup-login">
              Already have an account? <span onClick={() => setState('login')}>Login here</span>
            </p>
          ) : (
            <p className="loginsignup-login">
              Create an account? <span onClick={() => setState('Sign Up')}>Click here</span>
            </p>
          )}

          <div className="loginsignup-agree">
            <input type="checkbox" id="agree" required />
            <label htmlFor="agree">By continuing, I agree to the terms of use & privacy policy</label>
          </div>
        </div>
      </form>
    </div>
  );
};

export default LoginSignup;
