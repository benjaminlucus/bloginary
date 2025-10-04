// app/blog/BlogContent.tsx
"use client"; // This component MUST be a client component

import Loader from "@/components/Loader";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

export default function BlogContent() {
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);

    // This hook is now safely within a client component
    const searchParams = useSearchParams();
    const category = searchParams.get("category");

    // Remove the console logs for production clarity
    // console.log('category is:  ', category)
    // console.log('searchparams is:  ', searchParams)

    useEffect(() => {
        // ... (Your existing useEffect logic) ...
        if (!category) {
            setBlogs([]);
            setLoading(false);
            return;
        }

        async function fetchCategoryBlogs() {
            try {
                const res = await fetch(`/api/getCategoryProducts?category=${category}`);
                const data = await res.json();

                if (res.ok) {
                    setBlogs(data.data);
                } else {
                    console.error(data.message);
                }
            } catch (err) {
                console.error("Failed to fetch blogs:", err);
            } finally {
                setLoading(false);
            }
        }

        fetchCategoryBlogs();
    }, [category]);

    if (loading) return <Loader />;

    if (!category) {
        return <p className="p-4 justify-center items-center flex">Please select a category.</p>;
    }

    if (!blogs.length) {
        // Assuming your 'blog' objects have a 'title' and 'content' for the map below
        return <p className="p-4 justify-center items-center flex">No blogs found in&nbsp;<strong>{category}</strong>.</p>;
    }

    // ... (Your existing return JSX for rendering blogs) ...
    return (
        <div className="p-4 space-y-4">
            <h1 className="text-2xl font-bold">Blogs in {category}</h1>
            <ul className="space-y-2">
                {blogs.map((blog, key) => (
                    <div className='flex gap-10 mb-15 w-full capitalize' key={key}>
                        <div className='h-85 w-120 relative  flex-1'>
                            <Image src={blog.coverImage || "/image2.webp"} alt='Description of image' fill className='object-cover absolute' />
                        </div>

                        <div className='flex flex-col gap-5 flex-1 justify-center items-start'>
                            <div className="flex gap-2 text-sm text-gray-500">
                                <span>{new Date(blog.createdAt).toLocaleDateString()}</span> ·
                                <span className="text-red-600 font-medium">{blog.category}</span>
                            </div>

                            <h1 className='font-bold text-3xl'>{blog.title}</h1>

                            <p>{blog.content.substring(0, 150)} ....</p>

                            <button className="button font-semibold px-4 py-2 rounded-[5px]"><Link href={`/blog/${blog._id}`}>Read More</Link></button>
                        </div>
                    </div>
                ))}
            </ul>
        </div>
    );
}