import Header from "@/components/Header";
import Link from "next/link";
import React from "react";

const Home = () => {
  console.log('what kind of compoennt is this?')
  return (
    <>
      <Header />
      <div>Hello world kaise </div>
      <Link href="/about">About</Link>
    </>
  );
};

export default Home;
