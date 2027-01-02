import {useContext, useState} from 'react';
import {Link, useNavigate} from 'react-router';
import axios from 'axios';
import {UserContext} from '../contexts/UserContext';

const LoginPage = () => {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const {setUser} = useContext(UserContext);
    const navigate = useNavigate();

    async function loginUser (ev) {
        ev.preventDefault();
        setError('');
        setLoading(true);
        try{
            const formData = new URLSearchParams();
            formData.append("username",email);
            formData.append("password", password);
            const data = await axios.post('auth/token', formData,{withCredentials:true} );
            // setUser(data);
            console.log(data);
            navigate("/");
        }
        catch(e){
            console.log(e);
            const message = e.response?.data?.detail || 'Login failed. Please check your credentials.';
            setError(message);
        }
        finally{
          setLoading(false);
        }
    }

    return (
        <div>
<div className="min-h-screen bg-[#fafbf8] px-4 py-16">

  <div className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/50 sm:p-10">

    {/* Heading */}
    <div className="mb-8 text-center">
      <h1 className="text-3xl font-bold tracking-tight text-[#101d35]">
        Welcome Back
      </h1>

      <p className="mt-2 text-sm text-slate-500">
        Log in to continue exploring smarter property valuation.
      </p>
    </div>

    {/* Login Form */}
    <form className="space-y-5" onSubmit={loginUser}>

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
        type="submit" disabled={loading}
        className="w-full rounded-xl bg-emerald-600 py-3.5 font-semibold text-white shadow-lg shadow-emerald-100 transition duration-200 hover:-translate-y-0.5 hover:bg-emerald-700 hover:shadow-emerald-200"
      >
        {loading ? 'Logging in .....' :'Log In'}
      </button>

    </form>

    {/* Register Link */}
    <div className="mt-7 border-t border-slate-100 pt-6 text-center">
      <p className="text-sm text-slate-500">
        Don't have an account?
        <Link
          to="/register"
          className="ml-1 font-semibold text-emerald-600 transition hover:text-emerald-700 hover:underline"
        >
          Register Now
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

export default LoginPage;