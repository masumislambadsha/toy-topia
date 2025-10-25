import React, { useEffect } from 'react';
import { Link } from 'react-router';
import AOS from "aos";
import "aos/dist/aos.css";

const ToyCard = ({ toy }) => {
  useEffect(() => {
    AOS.init({
      duration: 700,
      easing: "ease-out-cubic",
    });
  }, []);

  return (
    <div data-aos="fade-up">
      <div className="rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 p-6 bg-white">
        <div data-aos="fade-up"
        key={toy.toyId}
        className=" rounded-2xl shadow-lg flex flex-col items-center overflow-hidden"
        style={{
          boxShadow:
            "0 8px 30px rgba(76,66,214,0.12), 0 1.5px 1.5px #c7d2fe",
        }}
      >
        <figure data-aos="fade-up" className="flex items-center justify-center mb-4 z-10">
          <img data-aos="fade-up"
            src={toy.pictureURL}
            alt={toy.toyName}
            className="object-contain rounded-md h-[110px] w-[130px] shadow-lg"
            onError={(e) => {
              e.currentTarget.src =
                "https://via.placeholder.com/130x110?text=No+Image";
            }}
          />
        </figure>
        <h3 data-aos="fade-up" className="font-bold text-lg text-indigo-800 truncate mb-1 z-10">
          {toy.toyName}
        </h3>
        <p data-aos="fade-up" className="text-sm text-indigo-600 font-semibold z-10 mb-1">
          ⭐ {toy.rating}
        </p>
        <p data-aos="fade-up" className="text-sm text-gray-600 z-10 mb-2 text-center">
          Available: {toy.availableQuantity} pcs
        </p>
        <p data-aos="fade-up" className="font-semibold text-indigo-800 mt-auto z-10 text-xl">
          Price: ${toy.price}
        </p>
        <Link
          to={`/toys/${toy.toyId}`}
          className="mt-6 px-6 py-2 bg-indigo-600 text-white rounded-full font-bold hover:bg-indigo-700 shadow-lg transition z-10 w-full text-center"
        >
          View More
        </Link>
      </div>
</div>

    </div>
  );
};

export default ToyCard;
