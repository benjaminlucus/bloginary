import { deleteBlogs, updateBlogs } from "@/utils/CRUD_Functions";
import { useState } from "react";

const BlogCard = ({ blog, refreshBlogs }) => {
    const [loading, setLoading] = useState(false); // fixed naming
    const [isOpen, setIsOpen] = useState(false);
    const [form, setForm] = useState({
        title: blog.title,
        content: blog.content || "",
        author: blog.author || "",
        description: blog.description,
        category: blog.category || "Others",
    });

    const onChange = (e) => {
        setForm((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    const onSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        await updateBlogs(blog._id, form);
        setIsOpen(false);
        setLoading(false);
        refreshBlogs(); // refresh dashboard
    };

    const publishBlog = async () => {
        try {
            setLoading(true);
            const publishRes = await fetch(`/api/blogs/${blog._id}/publish`, {
                method: "PATCH",
            });
            const publishData = await publishRes.json();
            if (publishRes.ok) {
                alert("Blog published successfully!");
                refreshBlogs();
            } else {
                alert("Error: " + publishData.message);
            }
        } catch (error) {
            console.error("Publish error:", error);
            alert("Something went wrong!");
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async () => {
        await deleteBlogs(blog._id);
        refreshBlogs();
    };
    return (
        <div
            key={blog._id}
            className="bg-white shadow-md rounded-xl border border-gray-200 p-5 flex flex-col justify-between hover:shadow-lg transition"
        >
            <div>
                <h2 className="text-lg font-semibold text-gray-800">{blog.title}</h2>
                <p className="text-gray-600 text-sm mt-2">{blog.description}</p>
            </div>

            <div className="mt-4 flex justify-between items-center">
                {/* Status Badge */}
                <span
                    className={`px-3 py-1 text-xs font-medium rounded-full ${blog.status === "published"
                            ? "bg-green-100 text-green-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                >
                    {blog.status}
                </span>

                {/* Action Buttons */}
                <div className="flex gap-2">
                    {blog.status === "draft" && (
                        <button
                            onClick={publishBlog}
                            disabled={loading}
                            className="px-3 py-1 text-xs bg-blue-600 text-white rounded-md hover:bg-blue-500 disabled:opacity-50"
                        >
                            {loading ? "Publishing..." : "Publish"}
                        </button>
                    )}
                    <button
                        onClick={() => setIsOpen(true)}
                        className="px-3 py-1 text-xs bg-indigo-600 text-white rounded-md hover:bg-indigo-500"
                    >
                        Edit
                    </button>
                    <button
                        onClick={() => handleDelete()}
                        className="px-3 py-1 text-xs bg-red-600 text-white rounded-md hover:bg-red-500"
                    >
                        Delete
                    </button>
                </div>
            </div>

            {/* Modal */}
            {isOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
                        <h3 className="text-xl font-semibold mb-4">Edit Blog</h3>
                        <form onSubmit={onSubmit} className="space-y-4">
                            <input
                                type="text"
                                name="title"
                                value={form.title}
                                onChange={onChange}
                                placeholder="Title"
                                className="w-full border px-3 py-2 rounded"
                            />
                            <input
                                type="text"
                                name="description"
                                value={form.description}
                                onChange={onChange}
                                placeholder="Description"
                                className="w-full border px-3 py-2 rounded"
                            />
                            <textarea
                                name="content"
                                value={form.content}
                                onChange={onChange}
                                rows="5"
                                placeholder="Content"
                                className="w-full border px-3 py-2 rounded"
                            />
                            <select
                                name="category"
                                value={form.category}
                                onChange={onChange}
                                className="w-full border px-3 py-2 rounded"
                            >
                                <option>Technology</option>
                                <option>Cooking</option>
                                <option>Travel</option>
                                <option>Others</option>
                            </select>

                            <div className="flex justify-end gap-3 mt-4">
                                <button
                                    type="button"
                                    onClick={() => setIsOpen(false)}
                                    className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-500 disabled:opacity-50"
                                >
                                    {loading ? "Saving..." : "Save Changes"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default BlogCard;
