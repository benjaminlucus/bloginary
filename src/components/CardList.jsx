import React from 'react'
import Card from './Card'

const CardList = () => {
  return (
    <div className=''>
      <div className='flex gap-10 flex-col'>
        <div>
        <h1 className='font-bold text-3xl my-[50px]'>Recent Posts</h1>
          <Card />
        </div>
        <div className="btns flex justify-between gap-10 mx-10">
          <button className='bg-red-500 px-6 py-4 text-white font-semibold'>Previous</button>
          <button className='bg-red-500 px-6 py-4 text-white font-semibold'>Next</button>
        </div>
      </div>
    </div>
  )
}

export default CardList