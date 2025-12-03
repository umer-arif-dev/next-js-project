

"use client";

import Navbar from "@/components/Navbar";

import Footer from "@/components/Footer";
import Card from "@/components/Card";
import Button from "@/components/Button";
import { useState, useEffect } from "react";
import InputField from "@/components/InputField";

function page() {
  const [cartCount, setCartCount] = useState(0);
  const [wishCount, setWishCount] = useState(0);
  const [search, setSearch] = useState(""); 

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

    setCartCount(cart.length);
    setWishCount(wishlist.length);
  }, []);
  return (
    <div>
      <Navbar cartCount={cartCount} wishCount={wishCount} />
   <div className="flex justify-center mt-4 mb-6">
          <InputField search={search} setSearch={setSearch} />
        </div>
<div className="flex justify-center gap-[1rem]  mt-[1.5rem] flex-wrap items-center sm:flex sm:flex-row md:flex md:flex-row xl:flex xl:flex-row 2xl:flex 2xl:flex-row flex-col">
          <Button content="All" size="medium" bgColor="bg-[#2b7fff]" />
          <Button content="Electronics" size="big" bgColor="bg-[#e5e7eb]" />
          <Button content="Clothing" size="big" bgColor="bg-[#e5e7eb]" />
          <Button
            content="Home & Furniture"
            size="big"
            bgColor="bg-[#e5e7eb]"
          />
          <Button
            content="Personal & Beauty care"
            size="big"
            bgColor="bg-[#e5e7eb]"
          />
          <Button content="Toys & Game" size="big" bgColor="bg-[#e5e7eb]" />
          <Button
            content="Sports & Outdoor"
            size="big"
            bgColor="bg-[#e5e7eb]"
          />

</div>

      <Card
            setCartCount={setCartCount}
            setWishCount={setWishCount}
            search={search}
          />
                <Footer />
    </div>
  );
}
export default page;
