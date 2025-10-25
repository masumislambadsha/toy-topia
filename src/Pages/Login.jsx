import React, { useState } from "react";
import {
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";
import { auth } from "../Firebase/firebase.config";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { Link, useLocation, useNavigate } from "react-router";
import { Bounce, toast } from "react-toastify";

const Login = () => {
  const [show, setShow] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  const handlePasswordChange = (e) => {
    const val = e.target.value;
    setPassword(val);
    if (val.length < 6) setError("Password must be at least 6 characters.");
    else if (!/[A-Z]/.test(val)) setError("Must contain uppercase letter.");
    else if (!/[a-z]/.test(val)) setError("Must contain lowercase letter.");
    else setError("");
  };

  const handleLogin = (e) => {
    e.preventDefault();
    signInWithEmailAndPassword(auth, email, password)
      .then(() => {
        toast.success("Welcome back!", { position: "bottom-center", transition: Bounce });
        const from = location.state?.from?.pathname || "/";
        navigate(from, { replace: true });
      })
      .catch((err) => {
        const msgs = {
          "auth/invalid-email": "Invalid email!",
          "auth/user-not-found": "User not found!",
          "auth/wrong-password": "Wrong password!",
          "auth/network-request-failed": "Network error!",
        };
        setError(msgs[err.code] || "Login failed");
        toast.error(msgs[err.code] || "Login failed", { position: "bottom-center", transition: Bounce });
      });
  };

  const handleGoogleLogin = () => {
    const provider = new GoogleAuthProvider();
    signInWithPopup(auth, provider)
      .then(() => {
        toast.success("Google login successful!", { position: "bottom-center", transition: Bounce });
        const from = location.state?.from?.pathname || "/";
        navigate(from, { replace: true });
      })
      .catch((err) => {
        toast.error(err.message, { position: "bottom-center", transition: Bounce });
      });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f5f6f7] px-4">
      <div className="bg-white border-4 border-indigo-600/80 rounded-4xl w-full max-w-md shadow-md py-10 px-7">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-9 text-indigo-700 font-poppins">Login</h2>

        <form onSubmit={handleLogin} className="flex flex-col gap-5">
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="rounded-lg border border-gray-300 py-3 px-4 text-gray-900 bg-gray-50 font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <div className="relative">
            <input
              type={show ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={handlePasswordChange}
              required
              className="rounded-lg border border-gray-300 py-3 px-4 w-full text-gray-900 bg-gray-50 font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <span
              className="absolute right-4 top-3.5 text-indigo-600 cursor-pointer text-xl"
              onClick={() => setShow(!show)}
            >
              {show ? <FaEye size={20} /> : <FaEyeSlash size={20} />}
            </span>
          </div>
          <div className="w-full text-right">
            <Link
              to="/forgotpassword"
              state={{ email }}
              className="text-sm text-indigo-700 font-semibold hover:underline"
            >
              Forgot password?
            </Link>
          </div>
          {error && <p className="text-red-600 font-semibold">{error}</p>}
          <button
            type="submit"
            className="bg-indigo-600 hover:bg-indigo-700 text-white w-full mt-1 rounded-lg py-3 text-lg font-bold shadow transition cursor-pointer"
            disabled={!!error}
          >
            Login
          </button>
        </form>

        <div className="my-3 text-center text-gray-400 font-medium">OR</div>
        <button
          onClick={handleGoogleLogin}
          className="flex items-center justify-center gap-3 border-2 border-indigo-600 w-full py-3 rounded-lg text-indigo-700 bg-white font-semibold hover:bg-indigo-50 transition cursor-pointer"
          type="button"
        >
          <span className="mr-2">
            <FcGoogle size={24} />
          </span>
          Continue with Google
        </button>
        <div className="pt-8 text-center text-gray-700">
          New to ToyTopia?{" "}
          <Link to="/register" className="text-indigo-700 font-bold hover:underline">
            Register here
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
