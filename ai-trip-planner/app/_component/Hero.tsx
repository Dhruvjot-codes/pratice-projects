"use client";


import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Globe2, Plane, Send } from 'lucide-react';
import React from 'react';
import { MagicCard } from "@/components/magicui/magic-card";
import { AuroraText } from "@/components/magicui/aurora-text";
import { VelocityScroll } from "@/components/magicui/scroll-based-velocity";
import { Particles } from "@/components/magicui/particles";
import { useUser } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';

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



function Hero() {

    const { user } = useUser();
    const router = useRouter();
    const onSend = () => { 
        if (!user) {
            router.push('/sign-in');
            return;
        }
        router.push('/create-new-trip');
    }
    return (
        <div className='mt-24 flex items-center justify-center flex-col gap-4 p-4'>
            {/* content  */}
            <div className='max-w-3xl w-full text-center mt-24 space-y-6'>

                <Particles color="#000000" quantity={100} className='absolute inset-0 z-0' />
                <h1 className='text-xl md:text-5xl font-bold hover:text-blue-500'>Plan Your Next Trip with AI <span className='text-green-500 hover:text-green-700'>Chatbot</span></h1>
                <p className='text-gray-500 text-lg mt-4'>Get personalized travel recommendations and itineraries with our AI-powered chatbot. Get your hotel , travel , meal bookings done effortlessly.</p>
                {/* input box */}

                <MagicCard className='w-full max-w-2xl p-6 bg-white shadow-lg rounded-lg'>
                    <div className='border rounded-2xl p-4 shadow-md relative'>
                        <Textarea placeholder='Type your message here...' className='w-full h-30 bg-transparent border border-gray-300 focus-visible:ring-0 resize-none rounded-md p-2' />
                        <Button size={'icon'} className='absolute right-2 bottom-2 bg-blue-500 text-white hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-full p-2'onClick={() => onSend()}
>
                            <Send className='h-6 w-6' />
                        </Button>
                    </div>
                </MagicCard>

                {/* suggestion list  */}
                <div className='flex gap-5'>
                    {suggestions.map((suggestion, index) => (
                        <div key={index} className='flex items-center rounded-full gap-2 border border-gray-300 p-2 cursor-pointer hover:bg-primary hover:text-white transition-colors duration-200'>
                            {suggestion.icon}
                            <h3 className='font-semibold'>{suggestion.title}</h3>

                        </div>
                    ))}
                </div>

                {/* scroll based velocity text */}
                <div className="relative flex w-full flex-col items-center justify-center overflow-hidden">
                    <VelocityScroll>Enjoy your Trip by Planning</VelocityScroll>
                    <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-background"></div>
                    <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-background"></div>
                </div>
                {/* aurora text  section  */}
                <div className=' bg-blue-50 p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300'>
                    <AuroraText className='text-5xl font-bold text-center text-blue-600 hover:text-blue-800 hover:text-7xl transition-colors duration-300 cursor-pointer'>Your Next Adventure Starts with Ai</AuroraText>
                    <p className='text-gray-500 text-2xl mt-4'>Let our AI guide you to the best travel experiences tailored just for you.</p>
                </div>
            </div>
        </div>
    )
}

export default Hero