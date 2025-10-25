import React from 'react';
import { Link, useLoaderData } from 'react-router';
import ToyCard from '../Components/ToyCard';

const AllToys = () => {
  const { data } = useLoaderData();

  return (
    <section className="bg-base-300 min-h-screen py-12 px-6">
      <div className="container max-w-7xl mx-auto px-4 py-10 space-y-16">
        <h1 className="text-4xl font-extrabold text-[#4636db] mb-10 text-center font-poppins">
          All Toys Collection
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 space-y-7 gap-12">
          {data.map((toy) => (
            <ToyCard key={toy.toyId} toy={toy} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default AllToys;
