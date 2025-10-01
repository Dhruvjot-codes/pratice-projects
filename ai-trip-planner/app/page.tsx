import React from "react";
import Hero from "./_component/Hero";
import { PopularCityList } from "./_component/PopularCityList"; // Importing as a named export
import Header from "./_component/Header"; // Ensure this path is correct
export default function Home() {
  return (
    <div>


      <Hero />
      <PopularCityList />

    </div>
  );
  }