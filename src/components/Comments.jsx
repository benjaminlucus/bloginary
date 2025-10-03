import React from 'react'
import SingleComment from './SingleComment'
import Link from 'next/link'

const Comments = () => {

    const status = 'unauth'
    return (
        <div>
            <h1 className='font-bold text-2xl my-[50px]'>Comments</h1>

            <div className='flex gap-5 justify-between items-center'>
                {status === 'unauth' ? (<>
                    <div className='flex gap-2 flex-col'>

                        <input type="text" disabled className='bg-white outline px-4 py-8 w-full text-black' placeholder='Leave your comment here!' />
                        <span>Not login? <Link href='/login' className='text-blue-500 underline'>Login in to comment??</Link></span>
                    </div>


                </>) : (<>
                    <input type="text" className='bg-white outline px-4 py-8 w-full text-black' placeholder='Leave your comment here!' />

                </>)}

                <div className='flex items-center'>
                    <button className='px-8 rounded-sm py-4 bg-green-700'>Send</button>
                </div>
            </div>

            <SingleComment />
            <SingleComment />
            <SingleComment />
        </div>
    )
}

export default Comments