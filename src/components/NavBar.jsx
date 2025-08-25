import React from "react";
import { useState } from "react";
import { logo } from "../assets";
import { navLinks } from "../constants";
import { ChevronDownIcon } from "@heroicons/react/24/solid";

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <header className="bg-black fixed w-full top-0 h-[60px] left-0 z-50 flex justify-between items-center flex-auto">
      <nav className="p-4 m-1 pl-20 flex flex-auto justify-between items-center">
        <img src={logo} alt="solana" className=" ml-10 w-[124px] " />

        <ul className=" flex flex-row space-x-10 mr-40 ">
          {navLinks.map((nav, index) => (
            <li
              key={nav.id}
              className={`  font-poppins font-normal cursor-pointer text-[16px] text-white`}
            >
              <a href={`${nav.id}`} className=" flex flex-row">
                {nav.title}{" "}
                <ChevronDownIcon className="  ml-2 h-3 w-3 mt-1 text-gray-300" />
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default NavBar;
