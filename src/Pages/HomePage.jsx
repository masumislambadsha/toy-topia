import React, { useEffect, useRef, useState } from "react";
import { useLoaderData } from "react-router";
import bearImg from "../assets/generated-image (4).png";
import ToyCard from "../Components/ToyCard";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import AOS from "aos";
import "aos/dist/aos.css";

const images = [
  "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d",
  "https://images.unsplash.com/photo-1454023492550-5696f8ff10e1",
  "https://images.unsplash.com/photo-1519125323398-675f0ddb6308",
];

const HomePage = () => {
  useEffect(() => {
    document.title = "ToyTopia | Home";
    AOS.init({ duration: 700, easing: "ease-out-cubic" });
  }, []);

  const { data } = useLoaderData();
  const popularToys = data.slice(0, 8);
  const [activeIndex, setActiveIndex] = useState(0);
  const swiperRef = useRef(null);

  return (
    <div className="bg-base-300 min-h-screen">
      <main className="container max-w-7xl mx-auto px-4 py-10 space-y-16">
        <section
          data-aos="fade-up"
          className="flex flex-col items-center w-full pb-6"
        >
          <div data-aos="fade-up" className="grid justify-center items-center">
            <Swiper
              loop={true}
              speed={3000}
              autoplay={{
                delay: 2000,
                disableOnInteraction: false,
              }}
              pagination={{
                dynamicBullets: true,
              }}
              modules={[Pagination, Autoplay]}
              className="md:w-[1000px] w-[310px] md:h-[600px] h-[200px] mx-auto border-5 rounded-2xl"
              ref={swiperRef}
              onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
            >
              {images.map((src, i) => (
                <SwiperSlide key={i}>
                  <img src={src} alt={`slide-${i + 1}`} className="w-full" />
                </SwiperSlide>
              ))}
            </Swiper>
            <div className="flex w-full justify-center py-2">
              <input
                type="range"
                min={0}
                max={images.length - 1}
                value={activeIndex}
                onChange={(e) => {
                  const idx = Number(e.target.value);
                  setActiveIndex(idx);
                  if (swiperRef.current && swiperRef.current.swiper) {
                    swiperRef.current.swiper.slideToLoop(idx);
                  }
                }}
                className="range"
                style={{ width: "200px", color: "black" }}
              />
            </div>
          </div>
        </section>
        <section>
          <h2 className="text-2xl md:text-3xl font-semibold text-center text-black mb-10 tracking-wide ">
            Popular Toys
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 space-y-7 gap-12">
            {popularToys.map((toy) => (
              <ToyCard key={toy.toyId} toy={toy} />
            ))}
          </div>
        </section>
        <div data-aos="fade-up" className="flex flex-col lg:flex-row justify-center items-center mt-20 gap-10 md:px-6">
  <section
    data-aos="fade-up"
    className="max-w-3xl flex lg:h-[420px] md:h-auto mx-auto  rounded-3xl shadow-xl p-8 flex-wrap items-center justify-between backdrop-blur-sm"
    style={{
      boxShadow: "0 10px 35px rgba(79,70,229,0.25)",
    }}
  >
    <div
      data-aos="fade-up"
      className="flex-1 space-y-5 text-center lg:text-left px-4"
    >
      <h2
        data-aos="fade-up"
        className="text-3xl font-extrabold text-indigo-800 drop-shadow-md font-poppins"
      >
        Seasonal Sale
      </h2>
      <p
        data-aos="fade-up"
        className="text-lg text-indigo-700 font-medium leading-relaxed"
      >
        Get ready for the ultimate joy ride!
        <br />
        Plushies & Books combo offers
        <br />
        <span className="font-bold text-indigo-600 text-xl animate-pulse">
          Extra 20% Off 🎈
        </span>
      </p>
      <button className="bg-indigo-700 text-white px-6 py-3 rounded-full font-bold shadow-lg hover:bg-indigo-800 hover:scale-105 transition-transform duration-300">
        See Deals 🎁
      </button>
    </div>
    <div
      data-aos="fade-up"
      className="flex-1 flex justify-center items-center relative min-w-[220px]"
    >
      <div className="absolute w-48 h-48 bg-indigo-200 blur-3xl opacity-40 rounded-full animate-pulse"></div>
      <img
        data-aos="fade-up"
        src={bearImg}
        alt="Teddy Bear reading"
        className="rounded-2xl shadow-2xl max-h-52 relative z-10 transform hover:scale-105 transition-all duration-300"
      />
    </div>
  </section>

  <section
    data-aos="fade-up"
    className="max-w-md mx-auto  rounded-3xl shadow-xl p-8 text-center relative flex md:flex-row flex-col overflow-hidden justify-center items-center gap-10 md:w-[456px]"
    style={{
      boxShadow: "0 10px 30px rgba(79,70,229,0.25)",
    }}
  >
    <div className="w-1/2 text-start">
      <h2
        data-aos="fade-up"
        className="text-2xl font-extrabold text-indigo-800 mb-4 relative z-10"
      >
        Featured Product
      </h2>
      <h3
        data-aos="fade-up"
        className="text-lg font-bold text-indigo-700 relative z-10"
      >
        Lego Classic Bricks
      </h3>
      <p
        data-aos="fade-up"
        className="text-sm text-gray-600 mb-2 relative z-10"
      >
        Building Blocks
      </p>
      <span
        data-aos="fade-up"
        className="text-indigo-600 font-bold text-base relative z-10"
      >
        ⭐ Top Seller
      </span>
      <p
        data-aos="fade-up"
        className="mt-4 text-indigo-800 text-sm relative z-10"
      >
        A vibrant collection of classic Lego bricks that sparks imagination and endless fun for kids and families.
      </p>
      <div
        data-aos="fade-up"
        className="mt-6 text-sm text-indigo-700 relative z-10"
      >
        <span>
          Sold by: <strong>Toys R Us Local</strong>
        </span>
        <br />
        <a
          data-aos="fade-up"
          href="mailto:contact@toysruslocal.com"
          className="text-indigo-600 hover:underline font-medium"
        >
          contact@toysruslocal.com
        </a>
      </div>
    </div>
    <div data-aos="fade-up" className="w-1/2">
      <img
        data-aos="fade-up"
        src="https://images.unsplash.com/photo-1519125323398-675f0ddb6308"
        alt="Lego Classic Bricks"
        className="rounded-xl w-full h-full object-cover mb-5 border-4 border-indigo-300 shadow-md relative z-10 transform hover:scale-105 transition"
      />
    </div>
  </section>
</div>

      </main>
      <section data-aos="fade-up" className="py-10">
        <h2
          data-aos="fade-up"
          className="text-2xl md:text-3xl font-semibold text-center text-black mb-6 tracking-wide"
        >
          Essential Toy Safety Tips
        </h2>
        <div
          data-aos="fade-up"
          className="flex flex-col lg:flex-row gap-6 lg:max-w-7xl max-w-xl mx-auto"
        >
          <div
            data-aos="fade-up"
            className="bg-indigo-100 rounded-xl shadow-md p-6 flex-1 flex flex-col h-full"
          >
            <span data-aos="fade-up" className="inline-block mb-3 text-xl">
              🧤
            </span>
            <h3
              data-aos="fade-up"
              className="font-semibold text-indigo-700 mb-2 text-lg"
            >
              Choking Hazard
            </h3>
            <p data-aos="fade-up" className="text-gray-700 text-base mb-2">
              Tiny toy parts pose serious risks for little ones. Always check
              age restrictions on packaging and avoid giving small or detachable
              toys to children under become choking hazards. restrictions on
              packaging and avoid
            </p>
            <ul
              data-aos="fade-up"
              className="text-gray-600 text-sm list-disc ml-5"
            >
              <li data-aos="fade-up">Look for "3+" label on packaging</li>
              <li data-aos="fade-up">Discard broken or loose parts promptly</li>
              <li data-aos="fade-up">
                Teach older siblings to keep their toys away from
                babies/toddlers
              </li>
            </ul>
          </div>
          <div
            data-aos="fade-up"
            className="bg-yellow-100 rounded-xl shadow-md p-6 flex-1 flex flex-col h-full"
          >
            <span data-aos="fade-up" className="inline-block mb-3 text-xl">
              ☀️
            </span>
            <h3
              data-aos="fade-up"
              className="font-semibold text-yellow-700 mb-2 text-lg"
            >
              Material Check
            </h3>
            <p data-aos="fade-up" className="text-gray-700 text-base mb-2">
              Your child’s safety comes first. We ensure every toy is crafted
              from high-grade, non-toxic materials and safe paints or finishes.
              Always check for product certifications and avoid toys with strong
              chemical smells or sharp edges.
            </p>
            <ul
              data-aos="fade-up"
              className="text-gray-600 text-sm list-disc ml-5"
            >
              <li data-aos="fade-up">
                Certified BPA-free plastics and non-toxic colors
              </li>
              <li data-aos="fade-up">Sturdy materials resist wear and tear</li>
              <li data-aos="fade-up">No small magnets or batteries exposed</li>
            </ul>
          </div>
          <div
            data-aos="fade-up"
            className="bg-pink-100 rounded-xl shadow-md p-6 flex-1 flex flex-col h-full"
          >
            <span data-aos="fade-up" className="inline-block mb-3 text-xl">
              🛡️
            </span>
            <h3
              data-aos="fade-up"
              className="font-semibold text-pink-700 mb-2 text-lg"
            >
              Cleanliness Matters
            </h3>
            <p data-aos="fade-up" className="text-gray-700 text-base mb-2">
              Keep toys clean to prevent germs from spreading! Wipe down plastic
              and wooden toys regularly with mild soap and water. Soft toys
              should be laundered frequently, and always dry completely before
              returning them to the play area.
            </p>
            <ul
              data-aos="fade-up"
              className="text-gray-600 text-sm list-disc ml-5"
            >
              <li data-aos="fade-up">
                Sanitize after every outdoor play session
              </li>
              <li data-aos="fade-up">Check for mold in bath/soft toys</li>
              <li data-aos="fade-up">Hand-wash delicate toys and air-dry</li>
            </ul>
          </div>
        </div>
      </section>
      <section data-aos="fade-up" className="py-10">
        <h2
          data-aos="fade-up"
          className="text-2xl md:text-3xl font-semibold text-center text-black mb-2 tracking-wide"
        >
          Playroom Decor with Toytopia
        </h2>
        <p
          data-aos="fade-up"
          className="text-center text-gray-500 mb-6 max-w-xl mx-auto"
        >
          Make your playroom magical! From vertical gardens to creative shelves,
          find inspiration to organize, decorate, and brighten your child’s toy
          space.
        </p>
        <div
          data-aos="fade-up"
          className="flex flex-col lg:flex-row gap-6 lg:max-w-7xl max-w-xl mx-auto"
        >
          <div
            data-aos="fade-up"
            className="bg-indigo-50 rounded-xl shadow-md p-6 flex-1 flex flex-col h-full"
          >
            <img
              data-aos="fade-up"
              src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80"
              alt="Living Walls"
              className="rounded-lg w-full h-36 object-cover mb-3"
            />
            <h3
              data-aos="fade-up"
              className="font-semibold text-black mb-1 text-lg"
            >
              Living Walls & Vertical Gardens
            </h3>
            <p data-aos="fade-up" className="text-gray-700 text-base mb-2">
              Install vertical planters to create a lush, green focal point in
              your child’s play area. These living accents purify air and
              inspire a love for nature.
            </p>
            <ul
              data-aos="fade-up"
              className="text-gray-600 text-sm list-disc ml-5"
            >
              <li data-aos="fade-up">Use sturdy wall mounts for safety</li>
              <li data-aos="fade-up">
                Choose low-maintenance, non-toxic plants
              </li>
              <li data-aos="fade-up">Involve kids in watering routines</li>
            </ul>
          </div>
          <div
            data-aos="fade-up"
            className="bg-indigo-50 rounded-xl shadow-md p-6 flex-1 flex flex-col h-full"
          >
            <img
              data-aos="fade-up"
              src="https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=400&q=80"
              alt="Terrariums"
              className="rounded-lg w-full h-36 object-cover mb-3"
            />
            <h3
              data-aos="fade-up"
              className="font-semibold text-black mb-1 text-lg"
            >
              Terrariums & Miniature Worlds
            </h3>
            <p data-aos="fade-up" className="text-gray-700 text-base mb-2">
              Glass terrariums filled with figurines, rocks, and moss spark
              creative play and storytelling.
            </p>
            <ul
              data-aos="fade-up"
              className="text-gray-600 text-sm list-disc ml-5"
            >
              <li data-aos="fade-up">
                Place on high shelves to avoid accidental falls
              </li>
              <li data-aos="fade-up">
                Combine fairy lights for magical effects
              </li>
              <li data-aos="fade-up">
                Switch themes by season or child’s interest
              </li>
            </ul>
          </div>
          <div
            data-aos="fade-up"
            className="bg-indigo-50 rounded-xl shadow-md p-6 flex-1 flex flex-col h-full"
          >
            <img
              src="https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=400&q=80"
              alt="Bookshelves & Plant Stands"
              className="rounded-lg w-full h-36 object-cover mb-3"
            />
            <h3
              data-aos="fade-up"
              className="font-semibold text-black mb-1 text-lg"
            >
              Bookshelves & Plant Stands
            </h3>
            <p data-aos="fade-up" className="text-gray-700 text-base mb-2">
              Combine favorite stories with greenery. Create themed bookshelf
              displays, alternating toys, books, and potted plants for color and
              variety.
            </p>
            <ul
              data-aos="fade-up"
              className="text-gray-600 text-sm list-disc ml-5"
            >
              <li data-aos="fade-up">Rotate featured books and toys monthly</li>
              <li data-aos="fade-up">Use lightweight, child-safe planters</li>
              <li data-aos="fade-up">
                Add reading cushions nearby for a cozy nook
              </li>
            </ul>
          </div>
        </div>
      </section>
      <section data-aos="fade-up" className="py-10">
        <h2
          data-aos="fade-up"
          className="text-2xl md:text-3xl font-semibold text-center text-black mb-6 tracking-wide"
        >
          Meet Our Toy Experts
        </h2>
        <div
          data-aos="fade-up"
          className="flex flex-col lg:flex-row gap-6 lg:max-w-7xl max-w-xl mx-auto"
        >
          <div
            data-aos="fade-up"
            className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center h-full"
          >
            <img
              data-aos="fade-up"
              src="https://randomuser.me/api/portraits/men/32.jpg"
              alt="Ethan Moore"
              className="rounded-full w-20 h-20 object-cover mb-3"
            />
            <h3
              data-aos="fade-up"
              className="font-semibold text-center text-black text-lg"
            >
              Ethan Moore
            </h3>
            <p
              data-aos="fade-up"
              className="text-sm text-gray-600 text-center mb-2"
            >
              Toy Quality Specialist
            </p>
            <p data-aos="fade-up" className="text-gray-700 text-sm text-center">
              Ethan brings years of experience in hands-on toy evaluation and
              safety standards. He is dedicated to ensuring every Toytopia
              product is fun, durable, and child-safe.
            </p>
          </div>
          <div
            data-aos="fade-up"
            className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center h-full"
          >
            <img
              data-aos="fade-up"
              src="https://randomuser.me/api/portraits/women/44.jpg"
              alt="Sofia Patel"
              className="rounded-full w-20 h-20 object-cover mb-3"
            />
            <h3
              data-aos="fade-up"
              className="font-semibold text-center text-black text-lg"
            >
              Sofia Patel
            </h3>
            <p
              data-aos="fade-up"
              className="text-sm text-gray-600 text-center mb-2"
            >
              Child Development Expert
            </p>
            <p data-aos="fade-up" className="text-gray-700 text-sm text-center">
              Sofia specializes in matching developmental stages to safe,
              engaging toys. She consults on age-appropriate recommendations and
              play-based learning strategies.
            </p>
          </div>
          <div
            data-aos="fade-up"
            className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center h-full"
          >
            <img
              data-aos="fade-up"
              src="https://randomuser.me/api/portraits/men/65.jpg"
              alt="Lucas Chen"
              className="rounded-full w-20 h-20 object-cover mb-3"
            />
            <h3
              data-aos="fade-up"
              className="font-semibold text-center text-black text-lg"
            >
              Lucas Chen
            </h3>
            <p
              data-aos="fade-up"
              className="text-sm text-gray-600 text-center mb-2"
            >
              Educational Play Advisor
            </p>
            <p data-aos="fade-up" className="text-gray-700 text-sm text-center">
              Lucas’s background in early childhood education ensures Toytopia’s
              collections encourage curiosity, creativity, and cognitive growth
              with every purchase.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
