"use client";

import BlogCard from "@/components/BlogCard";
import Loader from "@/components/Loader";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Dashboard() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchBlogs = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/getAdminSpecificBlogs", { credentials: "include", method: "GET" });
      const data = await res.json();
      if (res.ok) {
        setBlogs(data.data); // ApiResponse { data, message, success }
      } else {
        console.error("Failed to fetch blogs:", data.message);
      }
    } catch (err) {
      console.error("Error fetching blogs:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  const draftBlogs = blogs.filter((b) => b.status === "draft");
  const publishedBlogs = blogs.filter((b) => b.status === "published");

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 flex gap-10 flex-col">
      {/* Header */}
      <div>
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">My Dashboard</h1>
          <Link href="/write">
            <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-500">
              + New Blog
            </button>
          </Link>
        </div>

        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          Published Blogs
        </h2>

        {
          loading ? <Loader /> :

            <>{publishedBlogs.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {publishedBlogs.map((blog) => (
                  <BlogCard key={blog._id} blog={blog} refreshBlogs={fetchBlogs} />
                ))}
              </div>
            ) : (
              <p className="text-gray-500">No published blogs yet.</p>
            )}
            </>
        }
      </div>

      <div>
        {/* Draft Blogs */}
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Draft Blogs</h2>
        {loading ? <Loader /> :
          <>{draftBlogs.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
              {draftBlogs.map((blog) => (
                <BlogCard key={blog._id} blog={blog} refreshBlogs={fetchBlogs} />
              ))}
            </div>
          ) : (
            <p className="text-gray-500 mb-10">No drafts available.</p>
          )}</>
        }
      </div>
    </div>
  );
}
