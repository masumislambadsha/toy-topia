import React, { useEffect, useState } from "react";
import { useLoaderData } from "react-router";
import { Bounce, toast } from "react-toastify";
import AOS from "aos";
import "aos/dist/aos.css";

const ToyDetails = () => {
  useEffect(() => {
    document.title = "ToyTopia | Toy Details";
    AOS.init({ duration: 700, easing: "ease-out-cubic", once: true });
  }, []);

  const { toy } = useLoaderData();
  const [formData, setFormData] = useState({ name: "", email: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success("🎉 Submission successful!", {
      position: "bottom-center",
      transition: Bounce,
    });
  };

  return (
    <div
      data-aos="fade-up"
      className="min-h-screen flex flex-col justify-center items-center bg-[#f5f6f7] px-4 py-10"
    >
      <div
        data-aos="fade-up"
        className="bg-white border-4 border-indigo-600/80 rounded-2xl shadow-md max-w-4xl w-full p-8"
      >
        <div
          data-aos="fade-up"
          className="flex flex-col md:flex-row gap-8 md:items-start items-center md:text-start text-center"
        >
          <img
            data-aos="fade-up"
            src={toy.pictureURL}
            alt={toy.toyName}
            className="w-44 h-44 object-contain rounded-xl border shadow"
          />
          <div data-aos="fade-up" className="flex-1">
            <h1
              data-aos="fade-up"
              className="text-3xl font-extrabold text-indigo-700 mb-2"
            >
              {toy.toyName}
            </h1>
            <p data-aos="fade-up" className="text-indigo-500 mb-1">
              Seller: <span className="font-semibold">{toy.sellerName}</span> (
              {toy.sellerEmail})
            </p>
            <p data-aos="fade-up" className="text-gray-500 mb-1">
              Category: <span className="font-semibold">{toy.subCategory}</span>
            </p>
            <p data-aos="fade-up" className="text-yellow-600 mb-1">
              Rating: <span className="font-semibold">{toy.rating}</span>
            </p>
            <p data-aos="fade-up" className="text-emerald-600 mb-1">
              Available:{" "}
              <span className="font-semibold">{toy.availableQuantity}</span> pcs
            </p>
            <p
              data-aos="fade-up"
              className="text-indigo-700 font-bold text-lg mt-2"
            >
              Price: ${toy.price}
            </p>
          </div>
        </div>
        <p
          data-aos="fade-up"
          className="mt-6 font-medium text-[17px] text-gray-700"
        >
          {toy.description}
        </p>
        <form
          onSubmit={handleSubmit}
          data-aos="fade-up"
          className="mt-10 border-t pt-6 flex flex-col gap-5"
        >
          <h2
            data-aos="fade-up"
            className="text-xl font-semibold text-indigo-700 mb-4"
          >
            Try Now Toy
          </h2>
          <input
            data-aos="fade-up"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="Enter your name"
            className="rounded-lg border border-gray-300 py-3 px-4 w-full focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium text-gray-900 bg-gray-50"
          />
          <input
            data-aos="fade-up"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            required
            placeholder="Enter your email"
            className="rounded-lg border border-gray-300 py-3 px-4 w-full focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium text-gray-900 bg-gray-50"
          />
          <button
            data-aos="fade-up"
            type="submit"
            className="bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-bold shadow transition"
          >
            Try Now
          </button>
        </form>
      </div>
    </div>
  );
};

export default ToyDetails;
