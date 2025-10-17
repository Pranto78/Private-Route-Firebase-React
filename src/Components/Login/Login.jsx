import React, { use } from "react";
import { NavLink } from "react-router";

import { AuthContext } from "../Context/AuthContext/AuthContext";
// import { auth } from "../Firbase/firebase.init";

const Login = () => {
  
    const {signInUser} = use(AuthContext);

    const handleSignIn = (e) =>{

        e.preventDefault();

        const email = e.target.email.value;
        const password = e.target.password.value;

        signInUser(email,password)
        .then(result=>{
            console.log(result.user)
            e.target.reset();
        })
        .catch(error=>{
            console.log(error)
        })
    }
  
  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content flex flex-col">
        <div className="text-center">
          <h1 className="text-8xl font-bold">Login now! </h1>
        </div>
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <div className="card-body">
            <form onSubmit={handleSignIn}>
              <fieldset className="fieldset">
                <label className="label">Email</label>
                <input type="email" className="input" name="email" placeholder="Email" />
                <label className="label">Password</label>
                <input
                  type="password"
                  className="input"
                  placeholder="Password"
                  name="password"
                />
                <div>
                  <a className="link link-hover">Forgot password?</a>
                </div>
                <button className="btn btn-neutral mt-4">Login</button>
              </fieldset>
            </form>

            <p>
              Please create an account!{" "}
              <NavLink
                to="/register"
                className="text-blue-500 font-bold underline hover:text-blue-800"
              >
                Register
              </NavLink>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
