import { div } from 'framer-motion/client';
import React from 'react'

// export const SelectTravellersList = [
//   {
//     id: 1,
//     title: "Solo",
//     description: "Traveling alone for self-discovery or leisure.",
//     icon: "🧍",
//     people: 1
//   },
//   {
//     id: 2,
//     title: "Couple",
//     description: "A romantic getaway for two.",
//     icon: "👫",
//     people: 2
//   },
//   {
//     id: 3,
//     title: "Family",
//     description: "A trip for the whole family to enjoy together.",
//     icon: "👨‍👩‍👧‍👦",
//     people: 4
//   },
//   {
//     id: 4,
//     title: "Friends",
//     description: "An adventure with your group of friends.",
//     icon: "👬",
//     people: 3
//   
export const SelectTravellersList = [
  {
    id: 1,
    title: "Solo",
    description: "Travel alone for self-discovery and adventure.",
    smallIcon: "🧍",
    people: 1
  },
  {
    id: 2,
    title: "Couple",
    description: "Enjoy a trip with your partner for romantic memories.",
    smallIcon: "👫",
    people: 2
  },
  {
    id: 3,
    title: "Family",
    description: "Share the joy of travel with your loved ones.",
    smallIcon: "👨‍👩‍👧‍👦",
    people: 4
  },
  {
    id: 4,
    title: "Friends",
    description: "Have fun and explore together with your group of friends.",
    smallIcon: "👬",
    people: 3
  }
];


function GroupSizeUi({ onSelectedOption }: any) {
  return (
    <div className='grid grid-cols-2 gap-2 md:grid-cols-4 items-center justify-items-center p-4'>
        {SelectTravellersList.map((item, index) => (
             <div key={index} className='flex flex-col items-center p-4 bg-amber-500 border rounded-lg shadow-md m-2 hover:bg-amber-100 transition-colors cursor-pointer'
             onClick={() =>onSelectedOption(item.title+":"+item.people)}>
                <h2>{item.smallIcon}</h2>
                <h2>{item.title}</h2>
             </div>
        ))}
    </div>
  )
}

export default GroupSizeUi