import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import ThemeToggle from './ThemeToggle'
import { Youtube, Facebook, Instagram, Twitter, Github } from 'lucide-react'
import AuthLinks from './AuthLinks'

const Navbar = () => {
  return (
    <div className='flex justify-between items-center  gap-10 h-20'>
        <div className="links md:flex gap-5 hidden  flex-1 justify-center ">
            <Instagram className='w-5'/>
            <Facebook className='w-5'/>
            <Twitter className='w-5'/>
            <Github className='w-5'/>
            <Youtube className='w-5'/>
        </div>

        <div className="text flex-1 text-center ">
            <h1 className='text-3xl font-bold'>Blog App</h1>
        </div>

        <div className="options flex flex-1 lg:gap-5 gap-3 justify-center items-center">
            <ThemeToggle/>

            <Link className='md:flex hidden' href='/'>Home</Link>
            <Link className='md:flex hidden' href='/about'>About</Link>
            <Link className='md:flex hidden' href='/contact'>Contact</Link>

            <AuthLinks/>
        </div>
    </div>
  )
}

export default Navbar