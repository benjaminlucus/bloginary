'use client'

import React from 'react'
import { ThemeContext } from '@/context/ThemeContext'
import { useContext } from 'react'
const ThemeToggle = () => {

  const { theme, toggle } = useContext(ThemeContext)

  return (
    <div className='w-10 h-5 rounded-full bg-black outline cursor-pointer relative' style={theme === 'light' ? { backgroundColor: 'white'} : { backgroundColor: 'black'}} onClick={() => toggle()}>
      <div className='bg-white rounded-full w-5 h-5 cursor-pointer absolute' style={theme === 'light' ? { left: 1, backgroundColor: 'black'} : { right: 1, backgroundColor: 'white'}}></div>
    </div>
  )
}

export default ThemeToggle