'use client';
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { useEffect, useState } from "react";
import Dashboard from "@/components/Dashboard";
import ProtectedRoute from "@/components/ProtectedRoute";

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
    <ProtectedRoute>

    <div>
         
      <Navbar cartCount={cartCount} wishCount={wishCount} />
   <Dashboard/>



<Footer />
    </div>
    </ProtectedRoute>

  );
}

export default page;