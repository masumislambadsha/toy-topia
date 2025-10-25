import React, { useContext, useState, useEffect } from "react";
import {
  createUserWithEmailAndPassword,
  updateProfile,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";
import { Bounce, toast } from "react-toastify";
import { auth } from "../Firebase/firebase.config";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { Link, useNavigate } from "react-router";
import { AuthContext } from "../Context/AuthProvider";

const Register = () => {
  useEffect(() => {
    document.title = "ToyTopia | Register";
  }, []);
  const { setUser } = useContext(AuthContext);
  const [show, setShow] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handlePasswordChange = (e) => {
    const val = e.target.value;
    setPassword(val);
    if (val.length < 6) setError("Password 6 characters minimum");
    else if (!/[A-Z]/.test(val)) setError("Include uppercase letter");
    else if (!/[a-z]/.test(val)) setError("Include lowercase letter");
    else setError("");
  };

  const validatePassword = (pwd) => {
    const rules = [
      { test: /.{6,15}/, msg: "6–15 characters required" },
      { test: /[a-z]/, msg: "One lowercase letter required" },
      { test: /[A-Z]/, msg: "One uppercase letter required" },
      { test: /\d/, msg: "One number required" },
    ];
    for (const r of rules)
      if (!r.test.test(pwd)) {
        toast.error(r.msg, { position: "bottom-center", transition: Bounce });
        return false;
      }
    return true;
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    const { name, email, photoUrl } = e.target;
    if (!validatePassword(password)) return;
    try {
      await createUserWithEmailAndPassword(auth, email.value, password);
      await updateProfile(auth.currentUser, {
        displayName: name.value,
        photoURL: photoUrl.value,
      });
      setUser(auth.currentUser);
      toast.success("Registered successfully!", {
        position: "bottom-center",
        transition: Bounce,
      });
      navigate("/");
    } catch (err) {
      const codes = {
        "auth/email-already-in-use": "Email taken",
        "auth/invalid-email": "Invalid email",
        "auth/weak-password": "Weak password",
      };
      toast.error(codes[err.code] || "Signup failed", {
        position: "bottom-center",
        transition: Bounce,
      });
    }
  };

  const handleGoogleSignUp = async () => {
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      setUser(result.user);
      toast.success("Google Sign Up Successful!", {
        position: "bottom-center",
        transition: Bounce,
      });
      navigate("/");
    } catch (err) {
      toast.error(err.message, {
        position: "bottom-center",
        transition: Bounce,
      });
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-[#f5f6f7] p-4">
      <div className="bg-white border-4 border-indigo-600/80 rounded-2xl shadow-md max-w-md w-full py-9 px-7">
        <h2 className="text-3xl font-bold text-indigo-700 mb-8 text-center font-poppins">
          Create Your ToyTopia Account
        </h2>
        <form onSubmit={handleSignup} className="flex flex-col gap-5">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            required
            className="rounded-lg border border-gray-300 py-3 px-4 w-full focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium text-gray-900 bg-gray-50"
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            required
            className="rounded-lg border border-gray-300 py-3 px-4 w-full focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium text-gray-900 bg-gray-50"
          />
          <input
            type="url"
            name="photoUrl"
            placeholder="Photo URL"
            required
            className="rounded-lg border border-gray-300 py-3 px-4 w-full focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium text-gray-900 bg-gray-50"
          />
          <div className="relative">
            <input
              type={show ? "text" : "password"}
              name="password"
              placeholder="Password"
              required
              value={password}
              onChange={handlePasswordChange}
              className="rounded-lg border border-gray-300 py-3 px-4 w-full focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium text-gray-900 bg-gray-50"
            />
            <span
              onClick={() => setShow(!show)}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 cursor-pointer text-indigo-600 z-10"
            >
              {show ? <FaEye size={20} /> : <FaEyeSlash size={20} />}
            </span>
          </div>
          {error && <p className="text-[#830018] font-semibold">{error}</p>}
          <button
            type="submit"
            disabled={!!error}
            className="bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-bold shadow transition cursor-pointer"
          >
            Register
          </button>
        </form>
        <div className="text-center my-3 font-semibold text-indigo-700">OR</div>
        <button
          onClick={handleGoogleSignUp}
          className="flex items-center justify-center gap-3 border-2 w-full border-indigo-600 py-3 rounded-lg text-indigo-700 font-semibold hover:bg-indigo-50 transition bg-white cursor-pointer"
        >
          <FcGoogle size={24} />
          Continue with Google
        </button>
        <p className="mt-8 text-center text-gray-700">
          Already have an account?{" "}
          <Link to="/login" className="font-bold ml-2 hover:underline text-indigo-700">
            Log in here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
