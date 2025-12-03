'use client';
import Link from "next/link";

function page() {
  return (
    <div>
      <h1>this is setting page </h1>
      <Link href="/contact">Contact</Link>
      <Link href="/home">home</Link>
    </div>
  );
}

export default page;
