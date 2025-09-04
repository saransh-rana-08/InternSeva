import React, { useState } from 'react'
import './Login.css'
// import { assets } from '../../assets/frontend_assets/assets';
const LoginPopUp = ({setShowLogin}) => {
  const [currentState,setCurrentState]=useState("Login");
  return (
    <div className='login-popup'>
      <form action="" className="login-popup-container">
        <div className="login-popup-title">
          <h2>{currentState}</h2>
          <div className='cross-btn' onClick={()=>setShowLogin(false)}>X</div>
        </div>
        <div className="login-popup-input">
          {currentState==="Login"?<>  </> : <input type="text" placeholder='Your Name' required/>}
          
          <input type="email" name="" id="" placeholder='Your Email' required />
          <input type="password" name="" id="" placeholder='Your Password' required />
        </div>
        <button>{currentState==="Sign Up"?"Create Account":"Login"}</button>
        <div className="login-popup-condition">
          <input type="checkbox" required/>
          <p>By continuing, I agree to the terms of use & privacy policy </p>
        </div>
        {currentState==="Login"?<p>Create a new Account? <span onClick={()=>setCurrentState("Sign Up")}>Click Here</span> </p>:<p>Already have an Account? <span onClick={()=>setCurrentState("Login")}>Login Here</span> </p>}
        
      </form>
      
    </div>
  )
}

export default LoginPopUp