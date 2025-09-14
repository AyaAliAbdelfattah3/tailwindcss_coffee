import React, { useState } from "react";
import { flower } from "../assets";
import { FaBars } from "react-icons/fa";
import { IoClose } from "react-icons/io5";

const links = [
  { id: 1, page: "Home", path: "/" },
  { id: 2, page: "About", path: "/about" },
  { id: 3, page: "Contact", path: "/contact" },
  { id: 4, page: "support", path: "/support" },
  { id: 5, page: "pricing", path: "/pricing" },
];
const NavBar = () => {
  const [open, setOpen] = useState(false);
  console.log("open state:", open);

  return (
    <div className="w-full h-[70px] bg-[#3f181c] ">
      <div className="container mx-auto flex justify-between items-center h-full px-4  ">
        {/* logo */}
        <div className="flex items-center text-white gap-2">
          <img src="https://abdulrhman-liart.vercel.app/assets/hot-beverages-Bxy0D0Ox.png" alt="logo" className="w-10" />
          <h1 className="text-3xl font-bold">Coffee</h1>
        </div>

        <ul className="hidden mdl:flex items-center gap-8 text-white text-[18px]">
          {links.map((link) => (
            <li
              key={link.id}
              className="px-2 py-1 hover:bg-[#a07353] transition duration-500 rounded"

            >
              <a href={link.path}>{link.page}</a>

            </li>
          ))}
        </ul>

        {/* Button */}
        <div className="hidden mdl:flex text-white gap-4">
          <button className="bg-transparent px-4 py-2 rounded font-medium border border-white   hover:border-orange-400  hover:text-orange-300  transition duration-300">
            Get Started
          </button>
        </div>
        <div
          className="mdl:hidden cursor-pointer text-white"
          onClick={() => setOpen(!open)}
        >
          {!open ? <FaBars fontSize="20px" /> : <IoClose fontSize="20px" />}
        </div>
      </div>
      {/* menu */}
      <div
        className={`fixed top-0 right-0 bg-[#482327] w-[200px] h-[100vh] transform ${
          open ? "translate-x-0" : "translate-x-full"
        } transition-transform duration-500 ease-in-out`}
      >
        <div
          className="absolute top-4 left-2 text-white cursor-pointer "
          onClick={() => setOpen(false)}
        >
          <IoClose fontSize="24px" />
        </div>

        <ul className="flex flex-col gap-7 text-white px-4 mt-16">
          {links.map((link) => (
            <li
              key={link.id}
              className="  px-2 py-1 hover:bg-[#7b3f45ad] transition duration-500 rounded"
            >
              <a href={link.path}>{link.page}</a>
            </li>
          ))}
        </ul>
        <div className="text-white flex flex-col mt-7 px-4 gap-4">
          <button className="bg-transparent px-4 py-2 rounded font-medium border border-white  hover:border-orange-400  hover:text-orange-300  transition duration-300">
            Get Started
          </button>
          
        </div>
      </div>
    </div>
  );
};

export default NavBar;
