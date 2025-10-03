import Image from 'next/image'
import Link from 'next/link'
import React from 'react'


const categories = [
  {
    name: "Style",
    slug: "style",
    color: "bg-pink-200",
    image: "/image2.webp",
  },
  {
    name: "Travel",
    slug: "travel",
    color: "bg-green-200",
    image: "/image2.webp", // 👈 same image
  },
  {
    name: "Food",
    slug: "food",
    color: "bg-yellow-200",
    image: "/image2.webp",
  },
  {
    name: "Technology",
    slug: "technology",
    color: "bg-blue-200",
    image: "/image2.webp",
  },
  {
    name: "Style",
    slug: "style",
    color: "bg-pink-200",
    image: "/image2.webp",
  },
  { 
    name: "Travel",
    slug: "travel",
    color: "bg-green-200",
    image: "/image2.webp", // 👈 same image
  },
];

const Category = () => {


  return (
    <div className='flex flex-col'>
      <h1 className='font-bold text-2xl my-[50px]'>Products Categories</h1>
      <div className="categories flex gap-5 justify-between flex-warp text-black">

        {categories.map((cat, i) => (
          <div
            key={i}
            className={`category rounded-[5px] flex flex-wrap justify-center items-center ${cat.color} h-18 xl:w-[15%] lg:w-[20%] md:w-[45%] w-[100%]`}
          >
            <Link
              href={`/blog?category=${cat.slug}`}
              className="flex gap-2 justify-center items-center"
            >
              <div className="rounded-full h-[32px] w-[32px] relative">
                <Image
                  src={cat.image}
                  alt={cat.name}
                  className="object-cover absolute rounded-full"
                  fill
                />
              </div>
              <span className="text-[15px]">{cat.name}</span>
            </Link>
          </div>
        ))}


      </div>
    </div>
  )
}

export default Category