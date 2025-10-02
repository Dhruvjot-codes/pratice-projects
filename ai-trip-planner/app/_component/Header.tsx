"user client";
import React from 'react'
import Image from 'next/image'
import { Link } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SmoothCursor } from "@/components/ui/smooth-cursor";
import { SignInButton, useUser } from '@clerk/nextjs';
// import Button from './button';

const menuOptions = [
  { name: 'Home', path: '/' },
  { name: 'Pricing', path: '/pricing' },
  { name: 'ContactUs', path: '/contact-us' },
];

function Header({ children }: { children?: React.ReactNode }) {
  const { user } = useUser();
  return (

    <div className='flex justify-between items-center p-4 bg-gray-100 shadow-md'>
      {/* logo  */}<SmoothCursor />
      <div className='flex items-center space-x-4'>
        <Image src="/logo.svg" alt="Logo" width={100} height={100} />
        <h2 className='font-bold text-2xl'>Trip Planner</h2>
      </div>
      {/* navigation menu */}
      <div className="flex gap-8 items-center">
        {menuOptions.map((menu) => (
          <a key={menu.path} href={menu.path} className="font-bold text-lg hover:scale-110 transition hover:text-2xl">
            {menu.name}
          </a>
        ))}
      </div>
      {/* get started button  */}
      {!user?<SignInButton mode="modal">
        <Button>
          Get Started
        </Button>
      </SignInButton>:
      <a className='hover:scale-110 transition' href={'/create-new-trip'}><Button> Create New Trip </Button></a>
      }
    </div>
  )
}

export default Header