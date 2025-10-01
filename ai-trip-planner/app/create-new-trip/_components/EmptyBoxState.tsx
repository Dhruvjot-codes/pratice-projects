import React from 'react'
import { BoxReveal } from "@/components/magicui/box-reveal";
import { Globe2, Plane } from 'lucide-react';

const suggestions = [
    {
        title: ' Create New Trip',

        icon: <Globe2 className='h-6 w-6 text-blue-500 hover:text-white' />
    },
    {
        title: ' Inspire Me where to go',

        icon: <Plane className='h-6 w-6 text-green-500' />
    },
    {
        title: ' Discover New Destinations',

        icon: <Globe2 className='h-6 w-6 text-orange-500' />
    },
    {
        title: ' Adventure Awaits',

        icon: <Globe2 className='h-6 w-6 text-yellow-500' />
    }
]


function EmptyBoxState({onselectOption}:any) {
  return (
    <div className='py-10 items-center'>
        <div className='text-center'><BoxReveal><h3 className='font-bold text-2xl text-center'>Starting Creating Your <strong className='text-blue-500'>Trip</strong> with AI! We care for <strong className='text-blue-500'>Your Experience</strong></h3></BoxReveal>
        <BoxReveal><h2 className='text-center justify-center text-xl '>In Just few steps...</h2></BoxReveal></div>
        <div className='flex gap-5 flex-col mt-5'>
                    {suggestions.map((suggestion, index) => (
                        <div key={index} onClick={()=>onselectOption(suggestion.title)} className='flex items-center rounded-full gap-2 border border-gray-300 p-2 cursor-pointer hover:bg-primary hover:text-white transition-colors duration-200'>
                            {suggestion.icon}
                            <h3 className='font-semibold'>{suggestion.title}</h3>

                        </div>
                    ))}
                </div>

    </div>
  )
}

export default EmptyBoxState