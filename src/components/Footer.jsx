import { Youtube, Facebook, Instagram, Twitter, Github } from 'lucide-react'
import Image from 'next/image'
import React from 'react'

const Footer = () => {
  return (
    <div className='md:p-15 p-3 flex lg:flex-row flex-col gap-10'>
      <div className="info flex gap-5 flex-col flex-1">
        <div className='flex gap-2 items-center'>
          <div className='relative sm:h-10 sm:w-10 w-7 h-7'>
            <Image src='/image2.webp' alt='Nothing' fill className='object-cover absolute rounded-full' />
          </div>
          <h1 className='font-bold sm:text-2xl text-xl'>Bloginary</h1>
        </div>
        <p className='text-[14px]'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aspernatur, modi accusantium odio a hic quo assumenda consectetur numquam cum veniam laboriosam maiores quisquam expedita esse! Minus nam labore dolorem dolor?</p>
        <div className="links flex gap-5">
          <Instagram className='w-5' />
          <Facebook className='w-5' />
          <Twitter className='w-5' />
          <Github className='w-5' />
          <Youtube className='w-5' />
        </div>
      </div>

      <div className="left flex gap-5 flex-1">
        <ul className='flex gap-2 flex-col flex-1'>
          <h1 className='font-bold font-xl'>Technology</h1>
          <li>Web Development</li>
          <li>Artificial Intelligence</li>
          <li>Mobile Apps</li>
          <li>Cybersecurity</li>
        </ul>
        <ul className='flex gap-2 flex-col flex-1'>
          <h1 className='font-bold font-xl'>Lifestyle</h1>
          <li>Travel</li>
          <li>Health & Wellness</li>
          <li>Food</li>
          <li>Fitness</li>
        </ul>
        <ul className='flex gap-2 flex-col flex-1'>
          <h1 className='font-bold font-xl'>Business</h1>
          <li>Startups</li>
          <li>Marketing</li>
          <li>Finance</li>
          <li>Entrepreneurship</li>
        </ul>
      </div>
    </div>
  )
}

export default Footer