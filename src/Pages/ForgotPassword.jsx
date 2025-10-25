import React, { useState, useEffect } from "react";
import { useLocation } from "react-router";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "../Firebase/firebase.config";
import { Bounce, toast } from "react-toastify";

const ForgotPassword = () => {
  const location = useLocation();
  const initialEmail = location.state?.email || "";
  const [email, setEmail] = useState(initialEmail);

  useEffect(() => {
    document.title = "ToyTopia | Forgot Password";
  }, []);

  const handleReset = (e) => {
    e.preventDefault();
    if (!email) {
      toast.warn("Please enter your email address.", {
        position: "bottom-center",
        transition: Bounce,
      });
      return;
    }
    sendPasswordResetEmail(auth, email)
      .then(() => {
        toast.success("Password reset email sent!", {
          position: "bottom-center",
          transition: Bounce,
        });
        setTimeout(() => {
          window.location.href = "https://mail.google.com";
        }, 1000);
      })
      .catch((error) => {
        let msg = "Password reset failed.";
        if (error.code === "auth/invalid-email") msg = "Invalid email address.";
        else if (error.code === "auth/user-not-found") msg = "No user found with this email.";
        toast.error(msg, { position: "bottom-center", transition: Bounce });
      });
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-[#f5f6f7] px-4">
      <div className="bg-white border-4 border-indigo-600/80 rounded-2xl shadow-md max-w-md w-full p-8">
        <h2 className="text-3xl font-poppins font-bold text-indigo-700 mb-8 text-center">
          Reset Your Password
        </h2>
        <form onSubmit={handleReset} className="flex flex-col gap-6">
          <input
            type="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="rounded-lg border border-gray-300 py-3 px-4 w-full focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-gray-50 font-medium text-gray-900"
          />
          <button
            type="submit"
            className="bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-semibold shadow transition"
          >
            Send Reset Link
          </button>
        </form>
      </div>
    </div>
  );
};

export default ForgotPassword;
