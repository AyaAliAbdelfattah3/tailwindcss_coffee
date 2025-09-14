import React from "react";

const Home = () => {
  return (
    <div className="container mx-auto  grid grid-cols-1 md:grid-cols-2 items-center gap-10 my-20">
            <div className="text-white flex flex-col gap-6 max-w-lg">
        <h1 className="text-3xl font-bold text-[#f58413]">Best Coffee</h1>
        <h2 className="text-4xl font-bold text-white">Make Your Day Great With Our Special Coffee</h2>
        <p className=" text-xl text-white">
          Welcome to our coffee paradise, where every bean tells a story and
          every cup sparks joy.
        </p>
        <div className="flex gap-5">
            <button className="bg-[#f58413] px-5 py-3 rounded-full font-bold hover:bg-transparent transition duration-300]">Order Now</button>
            <button className="bg-transparent  px-5 py-3 rounded-full font-bold border  hover:bg-[#f58413] transition duration-300">Contact Us</button>
        </div>
      </div>
      <div className="flex justify-center">
            <img src="https://abdulrhman-liart.vercel.app/assets/coffee-hero-section-BJrkd7KL.png"/>

      </div>
    </div>
  );
};

export default Home;
