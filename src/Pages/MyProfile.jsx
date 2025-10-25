import React, { useContext, useState, useEffect } from "react";
import { AuthContext } from "../Context/AuthProvider";
import { updateProfile } from "firebase/auth";
import { Bounce, toast } from "react-toastify";
import { Navigate, useLocation } from "react-router";
import PacmanLoader from "react-spinners/PacmanLoader";

const MyProfile = () => {
  useEffect(() => {
    document.title = "ToyTopia | My Profile";
  }, []);

  const { user, loading } = useContext(AuthContext);
  const [displayName, setDisplayName] = useState("");
  const [photoURL, setPhotoURL] = useState("");
  const [loadingSave, setLoadingSave] = useState(false);
  const location = useLocation();

  useEffect(() => {
    if (user) {
      setDisplayName(user.displayName || "");
      setPhotoURL(user.photoURL || "");
    }
  }, [user]);

  const handleUpdate = (e) => {
    e.preventDefault();
    if (!user) return;
    setLoadingSave(true);
    updateProfile(user, { displayName, photoURL })
      .then(() => {
        toast.success("Profile updated!", {
          position: "bottom-center",
          transition: Bounce,
        });
      })
      .catch((err) => {
        toast.error("Update failed: " + err.message, {
          position: "bottom-center",
          transition: Bounce,
        });
      })
      .finally(() => {
        setLoadingSave(false);
      });
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-50">
        <PacmanLoader size={50} color="#22c55e" />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} />;
  }

  return (
    <div className="min-h-screen bg-[#f5f6f7] flex items-center justify-center px-2">
      <div className="max-w-xl w-full border-4 border-indigo-600/80 rounded-4xl bg-white mx-auto p-6 lg:p-10 shadow-md">
        <h2 className="text-3xl font-extrabold text-indigo-700 mb-7 text-center font-poppins">
          GREEN NEST PROFILE
        </h2>

        <section className="mb-8 bg-green-50 rounded-xl py-7 flex flex-col items-center">
          <img
            src={photoURL || "https://i.ibb.co/7vYJ1f6/user-placeholder.png"}
            alt="Profile"
            className="w-24 h-24 rounded-full border-4 border-indigo-600 shadow object-cover mb-2"
          />
          <div className="flex flex-col items-center">
            <div className="flex items-center gap-2 mt-2 mb-1">
              <span className="text-indigo-900 text-xl font-semibold">{displayName}</span>
            </div>
            <div className="flex items-center gap-2 text-indigo-700">
              <svg className="w-5 h-5" fill="none" stroke="currentColor">
                <path d="M12 4v16m8-8H4" strokeWidth={2} strokeLinecap="round" />
              </svg>
              <span className="text-xs sm:text-base">{user?.email}</span>
            </div>
            <div className="text-[13px] text-gray-600 mt-2">
              Member since : {user?.metadata?.creationTime || "N/A"}
            </div>
          </div>
        </section>

        <section>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-indigo-700 text-lg">🧑‍💻</span>
            <span className="text-xl font-semibold text-gray-800">My Profile Settings</span>
          </div>
          <p className="text-gray-500 mb-5 text-sm">
            Change your user name and profile image by submitting the name and image url in the form below.
          </p>

          <form onSubmit={handleUpdate} className="flex flex-col gap-4">
            <label className="text-sm font-medium text-gray-800 mb-1">Display Name</label>
            <input
              type="text"
              value={displayName}
              placeholder="Enter your full name"
              onChange={(e) => setDisplayName(e.target.value)}
              required
              className="rounded-lg border border-gray-300 py-3 px-4 w-full focus:outline-none focus:ring-2 focus:ring-green-500 bg-gray-50 font-medium text-gray-900"
            />
            <label className="text-sm font-medium text-gray-800 mb-1">Photo URL</label>
            <input
              type="url"
              value={photoURL}
              placeholder="Enter your picture link"
              onChange={(e) => setPhotoURL(e.target.value)}
              required
              className="rounded-lg border border-gray-300 py-3 px-4 w-full focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-gray-50 font-medium text-gray-900"
            />
            <button
              type="submit"
              disabled={loadingSave}
              className="mt-2 bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-bold shadow transition"
            >
              {loadingSave ? "Updating..." : "Update Profile"}
            </button>
          </form>
        </section>
      </div>
    </div>
  );
};

export default MyProfile;
