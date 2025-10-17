// import { createUserWithEmailAndPassword } from 'firebase/auth';
import React, { use } from 'react';
import { NavLink } from 'react-router';
// import { auth } from '../Firbase/firebase.init';
import { AuthContext } from '../Context/AuthContext/AuthContext';

const Register = () => {

    const {createUser} = use(AuthContext)

    const handleSubmit = (e) =>{
        e.preventDefault();

        const email = e.target.email.value;
        const pass = e.target.password.value;

        createUser(email,pass)
        .then(result =>{
            console.log(result.user)
        })
        .catch(error=>{
            console.log(error)
        })
    }


    return (
      <div className="hero bg-base-200 min-h-screen">
        <div className="hero-content flex flex-col">
          <div className="text-center">
            <h1 className="text-5xl font-bold">Registration now!</h1>
          </div>
          <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                <fieldset className="fieldset">
                  <label className="label">Username</label>
                  <input type="text" name='name' className="input" placeholder="username" />
                  <label className="label">Email</label>
                  <input type="email" name='email' className="input" placeholder="Email" />
                  <label className="label">Password</label>
                  <input
                    type="password"
                    className="input"
                    placeholder="Password"
                    name='password'
                  />
                  <div>
                    <a className="link link-hover">Forgot password?</a>
                  </div>
                  <button className="btn btn-neutral mt-4">Register</button>
                </fieldset>
              </form>

              <p>
                Already have an account?{" "}
                <NavLink
                  to="/login"
                  className="text-blue-500 font-bold underline hover:text-blue-800"
                >
                  Login
                </NavLink>
              </p>
            </div>
          </div>
        </div>
      </div>
    );
};

export default Register;