import Image from 'next/image'
import React from 'react'

const Featured = () => {
  return (
    <div className='flex flex-col justify-center items-center gap-10 '>
      <div>
        <h1 className='lg:text-5xl md:text-4xl text-3xl'> <span className='font-bold'>Lorem ipsum similique iure nesciunt, </span>labortiis eaque. Suscipit!</h1>
      </div>

      <div className='flex gap-10 justify-center items-center flex-wrap'>
        <div className='h-100 flex-1 relative '>
          <Image src='/image2.webp' alt='Description of image' fill className='object-cover' />
        </div> 

        <div className='flex-1 flex gap-5 flex-col'>
          <h3 className='text-3xl font-bold'>Lorem, ipsum dolor sit amet consectetur adipisicing elit.</h3>
          <p className='text-[15px]'>Saepe, voluptates obcaecati pariatur modi beatae libero eligendi fugit? Iusto dolorum, quo corrupti sit illo sint sed, tempora nostrum soluta, veniam numquam.</p>

          <button className='button font-semibold px-4 py-2 rounded-[5px]'>Read More</button>
        </div>
      </div>
    </div>
  )
}

export default Featured