"use client";
import { useState } from "react";
import Editor from "./Editor";

export default function AddBlog() {

  const [form, setForm] = useState({
    title: "",
    content: "",
    author: "",
    description: "",
    category: "Others",
  })

  const [loading, setloading] = useState(false);
  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const saveDraft = async () => {
    try {
      const res = await fetch("/api/blogSubmit", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (res.ok) {
        alert("Draft saved!");
      } else {
        alert("Error: " + data.message);
      }
    } catch (error) {
      console.error("Save draft error:", error);
      alert("Something went wrong!");
    }
  };

  const publishBlog = async (e) => {
    e.preventDefault();
    try {
      setloading(true);
      // 1. Submit blog
      const res = await fetch("/api/blogSubmit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (!res.ok) {
        alert("Error: " + data.message);
        return;
      }

      // 2. Call publish API
      const publishRes = await fetch(`/api/blogs/${data.data._id}/publish`, {
        method: "PATCH",
      });

      const publishData = await publishRes.json();
      if (publishRes.ok) {
        alert("Blog published successfully!");
        setForm({
          title: "",
          description: "",
          content: "",
          author: "",
          category: "Others",
        });
      } else {
        alert("Error: " + publishData.message);
      }
    } catch (error) {
      console.error("Publish error:", error);
      alert("Something went wrong!");
    } finally {
      setloading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      {/* Page Header */}
      <h1 className="text-3xl font-bold text-gray-900 mb-8">
        Create a New Blog Post
      </h1>

      <form onSubmit={publishBlog} className="space-y-6 bg-white p-6 rounded-lg shadow">
        {/* Title */}
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1"
          >
            Blog Title
          </label>
          <input value={form.title} onChange={onChange} disabled={loading} id="title" name="title" type="text" placeholder="Enter your blog title" className="w-full border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 rounded-md px-3 py-2"
          />
        </div>
        {/* Content */}
        <div>
          <label
            htmlFor="content"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Blog Content
          </label>
          <Editor form={form} setform={setForm} loading={loading}/>
        </div>

        {/* Author */}
        <div>
          <label
            htmlFor="author"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Author
          </label>
          <input
            value={form.author}
            disabled={loading}
            onChange={onChange}
            id="author"
            name="author"
            type="text"
            placeholder="e.g. john doe"
            className="w-full border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 rounded-md px-3 py-2"
          />
        </div>

        <div>
          <label
            htmlFor="description"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Description
          </label>
          <input
            value={form.description}
            disabled={loading}
            onChange={onChange}
            id="description"
            name="description"
            type="text"
            placeholder="e.g. This is a web page......."
            className="w-full border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 rounded-md px-3 py-2"
          />
        </div>

        <div>
          <label
            htmlFor="category"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Category
          </label>
            
          <select disabled={loading} value={form.category} onChange={onChange} name="category" id="category" className="w-full border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 rounded-md px-3 py-2">
            <option>Technology</option>
            <option>Cooking</option>
            <option>Travel</option>
            <option>Others</option>
          </select>
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-4">
          <button
            type="button"
            onClick={saveDraft}
            disabled={loading}
            className="bg-gray-100 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-200"
          >
            Save Draft
          </button>
          <button
            type="submit"
            disabled={loading}
            className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-500"
          >
            Publish
          </button>
        </div>
      </form>
    </div>
  );
}


