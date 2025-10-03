import React from 'react'
import Featured from '../components/Featured'
import Category from '../components/Category'
import CardList from '../components/CardList'

const Home = () => {
  return (
    <div>
      <Featured/>
      <Category/>
      <div>
        <CardList/>
      </div>
    </div>
  )
}

export default Home