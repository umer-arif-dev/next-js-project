"use client";
import "@fortawesome/fontawesome-free/css/all.min.css";

import Link from "next/link";
import Image from "next/image";
import wheel from "../public/wheel.png";
function Navbar({ cartCount, wishCount }) {
  try {
    return (
      <header className="bg-[#101828] p-[1rem] flex justify-between items-center pl-[1rem] pr-[1rem]">
        {" "}
        <div className="flex items-center gap-[0.5rem] ">
          {" "}
          <Image src={wheel} alt="wheel" className="w-[3rem]" />{" "}
          <h1 className="text-white text-[2rem] text-[] font-bold hover:text-[#1f5ecc] hover:scale-105 ">
            {" "}
            E-Commerce{" "}
          </h1>{" "}
        </div>{" "}
        <div>
          {" "}
          <ul className=" flex-row items-center text-[1.1rem] text-white gap-[1rem] hidden sm:hidden md:flex xl:flex-3 2xl:flex ">
            {" "}
            <li className="text-[blue]">
              {" "}
              {/* <a href="index.html">Home</a> */} <Link href="/">Home</Link>{" "}
            </li>{" "}
            <li className="transition-all duration-300 hover:text-[#1f5ecc] hover:scale-105 ">
              {" "}
              {/* <a href="About.html">About</a> */}{" "}
              <Link href="/about">About</Link>{" "}
            </li>{" "}
            <li className="transition-all duration-300 hover:text-[#1f5ecc] hover:scale-105">
              {" "}
              <Link href="/contact">Contact</Link>{" "}
            </li>{" "}
          </ul>{" "}
        </div>{" "}
        <div className="flex flex-col gap-[1rem] pr-[0.5rem] items-center sm:flex-row sm:items-center md:flex-row md:items-center xl:flex-row xl:items-center 2xl:flex-row 2xl:items-center">
          {" "}
          {/* <a href="icon.html" className="relative"> */}{" "}
          <Link href="/wishlist" className="relative">
            {" "}
            <i className="text-[white] text-[2rem] fa-solid fa-heart-pulse transition-all duration-300 hover:text-[red] hover:scale-105 "></i>{" "}
            <span
              id="cartWish"
              className="absolute top-[-10px] right-[-10px] bg-red-600 text-white text-[0.8rem] px-[6px] py-[2px] rounded-full"
            >
              {" "}
              {wishCount}
            </span>{" "}
          </Link>{" "}
          {/* </a> */}{" "}
          <div>
            {" "}
            <Link href="/cart" className="relative">
              {" "}
              <i className="text-[white] text-[2rem] fa-solid fa-cart-shopping hover:text-[red] transition-all duration-300 hover:scale-105"></i>{" "}
              <span
                id="cartCount"
                className="absolute top-[-10px] right-[-10px] bg-red-600 text-white text-[0.8rem] px-[6px] py-[2px] rounded-full"
              >
                {cartCount}
              </span>{" "}
            </Link>{" "}
          </div>{" "}
          <Link href="/dashboard">
            {" "}
            <button className="text-[white] hover:bg-[#1f5ecc] hover:scale-105 transition-all duration-300 sm:hidden hidden md:hidden xl:block 2xl:block bg-[#193cb8] p-[0.7rem] pl-[2rem] pr-[2rem] rounded-[0.4rem]">
              {" "}
              Admin Dashboard{" "}
            </button>{" "}
          </Link>{" "}
          <i
            id="side-bar"
            className=" text-[white] text-[2rem] transition-all duration-300 hover:text-[red] hover:scale-105 fa-solid fa-bars xl:invisible 2xl:invisible"
          ></i>{" "}
        </div>{" "}
      </header>
    );
  } catch (error) {
    console.log(error.stack);
  }
}
export default Navbar;
