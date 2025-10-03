"use client"

import Image from 'next/image'
import Link from 'next/link';
import React, { useEffect, useState } from 'react'
import Loader from './Loader';


const Card = () => {
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        async function fetchBlogs() {
            setLoading(true)
            const res = await fetch("/api/getBlogs");
            const data = await res.json();
            if (res.ok) {
                setBlogs(data.data); // because ApiResponse has { data, message, success }
            }
            console.log(data)
            setLoading(false)
        }
        fetchBlogs();
    }, []);

    function capitalizeWords(str) {
        return str.replace(/\b\w/g, (char) => char.toUpperCase());
    }

    if(loading) {
        return <><Loader/></>
    }

    return (
        <div>
            {blogs.map((blog, key) => (
                <div className='flex gap-10 mb-15 w-full capitalize' key={key}>
                    <div className='h-85 w-120 relative  flex-1'>
                        <Image src={blog.coverImage || "/image2.webp"} alt='Description of image' fill className='object-cover absolute' />
                    </div>

                    <div className='flex flex-col gap-5 flex-1 justify-center items-start'>
                        <div className="flex gap-2 text-sm text-gray-500">
                            <span>{new Date(blog.createdAt).toLocaleDateString()}</span> ·
                            <span className="text-red-600 font-medium">{capitalizeWords(blog.category)}</span>
                        </div>

                        <h1 className='font-bold text-3xl'>{blog.title}</h1>

                        <p>{blog.content.substring(0, 150)} ....</p>

                        <button className="button font-semibold px-4 py-2 rounded-[5px]"><Link href={`/blog/${blog._id}`}>Read More</Link></button>
                    </div>


                </div>
            ))}
        </div>
    )
}

export default Card