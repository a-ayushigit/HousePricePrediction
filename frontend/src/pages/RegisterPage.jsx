import React, {useState} from 'react';
import {Link, useNavigate} from 'react-router'
import axios from 'axios'

const RegisterPage = () => {
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [fullname, setFullname] = useState("");

    const navigate = useNavigate();
    function checkForm(username, email, fullname, password){
      const errors = {};
      const nameRegex =  /^[a-zA-Z\s'-]{2,50}$/;
      const usernameRegex = /^[a-zA-Z][a-zA-Z0-9_]{2,15}$/;
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
      if(!nameRegex.test(fullname.trim())){
        errors.fullName = "Full name must be 2–50 characters and contain only letters.";

      }
      if (!usernameRegex.test(username.trim())) {
    errors.username = "Username must be 3–16 characters, start with a letter, and use only letters, numbers, or underscores.";
  }
      if (!emailRegex.test(email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

      if (!passwordRegex.test(password)) {
    errors.password = "Password must be at least 8 characters with uppercase, lowercase, a number, and a special character.";
  }

     return {
      isValid:Object.keys(errors).length === 0,
      errors
     }

    }

    async function registerUser(ev){
        ev.preventDefault();
        try{
          const check =checkForm(username, email, fullname, password);
          if(check.isValid){
             const res =  await axios.post('/auth/register', 
            {
                username, email, password, fullname
            }
           );
           navigate("/login");
           console.log(res);
          }else{
            
            // return (<div>
            //   {check.errors}
            // </div>)
            console.log(check.errors);
          }
          
        }
        catch(e){
          console.log(e);
        }
    }

    return (
        <div>
          
<div className="min-h-screen bg-[#fafbf8] px-4 py-16">

  <div className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/50 sm:p-10">

    {/* Heading */}
    <div className="mb-8 text-center">
      <h1 className="text-3xl font-bold tracking-tight text-[#101d35]">
        Create an Account
      </h1>

      <p className="mt-2 text-sm text-slate-500">
        Join EstateIQ and explore smarter property valuation.
      </p>
    </div>

    {/* Registration Form */}
    <form className="space-y-5" onSubmit={registerUser}>

      <div>
        <label className="mb-2 block text-sm font-semibold text-slate-700">
          Username
        </label>
        <input
          type="text"
          placeholder="e.g. Emily@21"
          value={username}
          onChange={ev => setUsername(ev.target.value)}
          className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-100"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-semibold text-slate-700">
          Full Name
        </label>
        <input
          type="text"
          placeholder="e.g. Emily Doe"
          value={fullname}
          onChange={ev => setFullname(ev.target.value)}
          className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-100"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-semibold text-slate-700">
          Email Address
        </label>
        <input
          type="email"
          placeholder="emilydoe@gmail.com"
          value={email}
          onChange={ev => setEmail(ev.target.value)}
          className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-100"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-semibold text-slate-700">
          Password
        </label>
        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={ev => setPassword(ev.target.value)}
          className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-100"
        />
      </div>

      <button
        type="submit"
        className="w-full rounded-xl bg-emerald-600 py-3.5 font-semibold text-white shadow-lg shadow-emerald-100 transition duration-200 hover:-translate-y-0.5 hover:bg-emerald-700 hover:shadow-emerald-200"
      >
        Create Account
      </button>

    </form>

    {/* Login Link */}
    <div className="mt-7 border-t border-slate-100 pt-6 text-center">
      <p className="text-sm text-slate-500">
        Already a member?
        <Link
          to="/login"
          className="ml-1 font-semibold text-emerald-600 transition hover:text-emerald-700 hover:underline"
        >
          Log In
        </Link>
      </p>
    </div>

  </div>

  <p className="mt-8 text-center text-xs text-slate-400">
    © 2026 EstateIQ. Intelligent Property Valuation Platform.
  </p>

</div>

        </div>
    )

}

export default RegisterPage;