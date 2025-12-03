"use client";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { useEffect, useState } from "react";
import Aside from "@/components/Aside";
import Cartdata from "@/components/CartTable";

function page() {
  const [cartCount, setCartCount] = useState(0);
  const [wishCount, setWishCount] = useState(0);

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

    setCartCount(cart.length);
    setWishCount(wishlist.length);
  }, []);

  return (
    <div>
      <Navbar cartCount={cartCount} wishCount={wishCount} />
      <div className="min-h-screen flex">
        <Aside />
        <div className="w-full">
          <Cartdata />
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default page;
