"use client";

import React from "react";
import { Carousel, Card } from "@/components/ui/apple-cards-carousel";

export function PopularCityList() {
  const cards = data.map((card, index) => (
    <Card key={card.src} card={card} index={index} />
  ));

  return (
    <div className="w-full h-full py-20">
      <h2 className="max-w-7xl pl-4 mx-auto text-xl md:text-5xl font-bold text-neutral-800 dark:text-neutral-200 font-sans">
       Some of Popular Destination to Visit
      </h2>
      <Carousel items={cards} />
    </div>
  );
}

const DummyContent = () => {
  return (
    <>
      {[...new Array(3).fill(1)].map((_, index) => {
        return (
          <div
            key={"dummy-content" + index}
            className="bg-[#F5F5F7] dark:bg-neutral-800 p-8 md:p-14 rounded-3xl mb-4"
          >
            <p className="text-neutral-600 dark:text-neutral-400 text-base md:text-2xl font-sans max-w-3xl mx-auto">
              <span className="font-bold text-neutral-700 dark:text-neutral-200">
                Enjoy your day out .
              </span>{" "}
              Explore the world with our latest travel guides and tips. Whether you're looking for adventure, relaxation, or cultural experiences, we've got you covered. Discover hidden gems, popular attractions, and everything in between. Get ready to pack your bags and embark on a journey of a lifetime!
            </p>
            <img
              src="https://assets.aceternity.com/macbook.png"
              alt="Macbook mockup from Aceternity UI"
              height="500"
              width="500"
              className="md:w-1/2 md:h-1/2 h-full w-full mx-auto object-contain"
            />
          </div>
        );
      })}
    </>
  );
};

const data = [
  {
    category: "Punjab",
    title: "You can explore the beauty of Punjab.",
    src: "https://images.unsplash.com/photo-1598519102179-6547728a67b1?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8cHVuamFifGVufDB8fDB8fHww",
    content: <DummyContent />,
  },
  {
    category: "Kashmir",
    title: "You can explore the beauty of Kashmir.",
    src: "https://images.unsplash.com/photo-1616190419596-e2839e7380d7?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fEthc2htaXJ8ZW58MHx8MHx8fDA%3D",
    content: <DummyContent />,
  },
  {
    category: "Maharashtra",
    title: "You can explore the beauty of Maharashtra.",
    src: "https://images.unsplash.com/photo-1572782252655-9c8771392601?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWFoYXJhc2h0cmF8ZW58MHx8MHx8fDA%3D",
    content: <DummyContent />,
  },

  {
    category: "Goa",
    title: "You can explore the beauty of Goa.",
    src: "https://plus.unsplash.com/premium_photo-1664304458186-9a67c1330d02?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Z29hfGVufDB8fDB8fHww",
    content: <DummyContent />,
  },
  {
    category: "Assam",
    title: "You can explore the beauty of Assam.",
    src: "https://images.unsplash.com/photo-1602020277972-99978250c8bd?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8YXNzYW18ZW58MHx8MHx8fDA%3D",
    content: <DummyContent />,
  },
  {
    category: "Haryana",
    title: "You can explore the beauty of Haryana.",
    src: "https://plus.unsplash.com/premium_photo-1661963839850-b4be117aff11?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aGFyeWFuYXxlbnwwfHwwfHx8MA%3D%3D",
    content: <DummyContent />,
  },
];
