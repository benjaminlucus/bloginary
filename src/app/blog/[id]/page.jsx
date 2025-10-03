"use client";
import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Loader from "@/components/Loader";

const BlogPost = () => {
    const { id } = useParams();
    const [blog, setBlog] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!id) return;
        async function fetchSingleBlog() {
            try {
                const res = await fetch(`/api/getSingleBlog/${id}`);
                const data = await res.json();

                if (res.ok) {
                    setBlog(data.data);
                }
            } catch (error) {
                console.error("Failed to fetch blog:", error);
            } finally {
                setLoading(false);
            }
        }

        fetchSingleBlog();
    }, [id]);


    if(loading) {
        return <><Loader/></>
    }

    if (!blog) {
        return (
            <div className="max-w-3xl mx-auto px-4 py-12 text-center">
                <p className="text-red-500">Blog not found.</p>
            </div>
        );
    }

    return (
        <article className="max-w-3xl mx-auto px-4 py-12">
            {/* Header */}
            <header className="mb-8 text-center">
                <h1 className="text-4xl font-extrabold mb-3">{blog.title}</h1>
                <p className="text-lg text-gray-500 italic mb-4">{blog.description}</p>

                {/* Author */}
                <div className="flex items-center justify-center space-x-3 text-sm">
                    <div className="text-center">
                        <p className="font-medium text-lg">
                            By <span>{blog.author}</span>
                        </p>
                        <p>
                            Published on{" "}
                            <time dateTime={blog.createdAt}>
                                {new Date(blog.createdAt).toLocaleDateString("en-US", {
                                    month: "long",
                                    day: "numeric",
                                    year: "numeric",
                                })}
                            </time>
                        </p>
                    </div>
                </div>
            </header>

            {/* Featured Image */}

            <img
                src={blog.image}
                alt="Featured"
                className="w-full h-auto rounded-xl shadow-lg mb-10"
            />

            {/* Content */}
            <div className="prose lg:prose-lg prose-gray dark:prose-invert mx-auto">
                <p>{blog.content}</p>
            </div>
        </article>
    );
};

export default BlogPost;
