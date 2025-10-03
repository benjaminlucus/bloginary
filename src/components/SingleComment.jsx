import Image from 'next/image'
import React from 'react'

const SingleComment = () => {
    return (
        <div>
            <div className='flex flex-col gap-5 my-10'>
                <div className='flex gap-2 items-center flex gap-2'>
                    <div className='relative sm:h-8 sm:w-8 w-7 h-7'>
                        <Image src='/image2.webp' alt='Nothing' fill className='object-cover absolute rounded-full' />
                    </div>
                    <div className='flex flex-col gap-2'>
                        <h1 className='font-bold sm:text-2xl text-xl'>Bloginary</h1>
                        <h2 className='text-sm '>12.37781.2883</h2>
                    </div>
                </div>

                <div>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint vitae corporis enim aperiam possimus, quidem fuga cum voluptate voluptatum vero repellat, quaerat blanditiis eaque accusamus commodi sed eos optio qui!</p>
                </div>
            </div>
        </div>
    )
}

export default SingleComment