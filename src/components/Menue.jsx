import React from "react";

const Menue = () => {
  const Data = [
    {
      id: 1,
      title: "Hot Beverages",
      desc: "Esse, numquam laudantium. Exercitationem molestias ipsum aut libero ipsam eos deleniti pariatur quia, eius sapiente minima voluptatibus laborum debitis qui?",
      img: "https://abdulrhman-liart.vercel.app/assets/cold-beverages-C3DjeGVD.png",
    },
    {
      id: 2,
      title: "Hot Beverages",
      desc: "Esse, numquam laudantium. Exercitationem molestias ipsum aut libero ipsam eos deleniti pariatur quia, eius sapiente minima voluptatibus laborum debitis qui?",
      img: "https://abdulrhman-liart.vercel.app/assets/desserts-ByukB0fu.png",
    },
    {
      id: 3,
      title: "Hot Beverages",
      desc: "Esse, numquam laudantium. Exercitationem molestias ipsum aut libero ipsam eos deleniti pariatur quia, eius sapiente minima voluptatibus laborum debitis qui?",
      img: "https://abdulrhman-liart.vercel.app/assets/refreshment-D-kVNGAg.png",
    },
    {
      id: 4,
      title: "Hot Beverages",
      desc: "Esse, numquam laudantium. Exercitationem molestias ipsum aut libero ipsam eos deleniti pariatur quia, eius sapiente minima voluptatibus laborum debitis qui?",
      img: "https://abdulrhman-liart.vercel.app/assets/special-combo-In1S3Bm1.png",
    },
    {
      id: 5,
      title: "Hot Beverages",
      desc: "Esse, numquam laudantium. Exercitationem molestias ipsum aut libero ipsam eos deleniti pariatur quia, eius sapiente minima voluptatibus laborum debitis qui?",
      img: "https://abdulrhman-liart.vercel.app/assets/coffee-hero-section-BJrkd7KL.png",
    },
    {
      id: 6,
      title: "Hot Beverages",
      desc: "Esse, numquam laudantium. Exercitationem molestias ipsum aut libero ipsam eos deleniti pariatur quia, eius sapiente minima voluptatibus laborum debitis qui?",
      img: "https://abdulrhman-liart.vercel.app/assets/burger-frenchfries-Cmz-waKa.png",
    },
  ];
  return (
    <div className="bg-[#252525] py-10 text-white">
      <div className=" flex flex-col items-center text-center  font-bold capitalize text-3xl mb-10">
        <h1>Our Menue</h1>
        <div className="bg-orange-400 w-[100px] h-[2px] mt-3"></div>
      </div>

      <div className=" container mx-auto grid grid-cols-1 md:grid-c0ls-2 lg:grid-cols-3 gap-10">
        {Data.map((item) => (
          <div
            key={item.id}
            className="bg-[#1e1e1e] p-7 rounded-lg shadow-md hover:shadow-lg transition duration-300"
          >
            <img src={item.img} className="w-52 rounded-md mb-4" />
            <h2 className="text-xl font-semibold mb-2">{item.title}</h2>
            <p className="text-sm text-gray-400">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Menue;
