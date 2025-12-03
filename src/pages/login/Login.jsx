import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; 
import wave from "../../assets/wave.svg";
import wave1 from "../../assets/wave.svg";
import { FaFacebook, FaInstagramSquare, FaGoogle } from "react-icons/fa";
import { RxAvatar } from "react-icons/rx";
import { RiLockPasswordFill } from "react-icons/ri";
import { FaSquareXTwitter, FaEnvelope } from "react-icons/fa6";
import { IoMdStats } from "react-icons/io";
import './login.css';




function Login() {
  const [isSignUpMode, setIsSignUpMode] = useState(false);
  const navigate = useNavigate(); 

  const handleSignUpClick = () => {
    setIsSignUpMode(true);
  };

  const handleSignInClick = () => {
    setIsSignUpMode(false);
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    navigate('/home'); 
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    setIsSignUpMode(false); 
    navigate('/');
  };

  return (
    <div className={`login-container ${isSignUpMode ? "sign-up-mode" : ""}`}>
      <div className="forms-container">
        <div className="signin-signup">
          <form onSubmit={handleLoginSubmit} className='sign-in-form'>
            <h2 className='login-title'>Sign In</h2>
            <div className="input-field">
              <i><RxAvatar /></i>
              <input type="text" placeholder='Username' />
            </div>
            <div className="input-field">
              <i><RiLockPasswordFill /></i>
              <input type="password" placeholder='Password' />
            </div>
            <input type="submit" value="Login" className='btn solid' />
            <p className='social-text'>or sign in with social platforms</p>
            <div className="social-media">
              <a href="" className="social-icon">
                <FaFacebook />
              </a>
              <a href="" className="social-icon">
                <FaSquareXTwitter />
              </a>
              <a href="" className="social-icon">
                <FaGoogle />
              </a>
              <a href="" className="social-icon">
                <FaInstagramSquare />
              </a>
            </div>
          </form>

          <form onSubmit={handleRegisterSubmit} className='sign-up-form'>
            <h2 className='login-title'>Sign up</h2>
            <div className="input-field">
              <i><RxAvatar /></i>
              <input type="text" placeholder='Username' />
            </div>
            <div className="input-field">
              <i><FaEnvelope /></i>
              <input type="email" placeholder='Email' />
            </div>
            <div className="input-field">
              <i><RiLockPasswordFill /></i>
              <input type="password" placeholder='Password' />
            </div>
            <input type="submit" value="Register" className='btn solid' />
            <p className='social-text'>or sign up with social platforms</p>
            <div className="social-media">
              <a href="" className="social-icon">
                <FaFacebook />
              </a>
              <a href="" className="social-icon">
                <FaSquareXTwitter />
              </a>
              <a href="" className="social-icon">
                <FaGoogle />
              </a>
              <a href="" className="social-icon">
                <FaInstagramSquare />
              </a>
            </div>
          </form>
        </div>
      </div>

      <div className="panels-container">
        <div className="panel left-panel">
          <div className="content">
            <h3>Join Darubini</h3>
            <p>At Darubini ya Afya, we enhance community health in Kenya.</p>
            <button className="btn transparent" id="sign-up-btn" onClick={handleSignUpClick}>Sign up</button>
          </div>
          <img src={wave1} className='image' alt="" />
        </div>

        <div className="panel right-panel">
          <div className="content">
            <h3>Welcome back</h3>
            <p>At Darubini ya Afya, we enhance community health in Kenya.</p>
            <button className="btn transparent" id="sign-in-btn" onClick={handleSignInClick}>Sign in</button>
          </div>
          <img src={wave} className='image' alt="" />
        </div>
      </div>
    </div>
  );
}

export default Login;
