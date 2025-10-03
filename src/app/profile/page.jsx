"use client";
import Link from "next/link";

export default function Profile() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-10 space-y-10">
      {/* Profile Header */}
      <div className="bg-white shadow rounded-xl p-6 flex items-center gap-6">
        <img
          src="https://ui-avatars.com/api/?name=John+Doe&background=random"
          alt="avatar"
          className="w-24 h-24 rounded-full object-cover"
        />
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-gray-900">John Doe</h1>
          <p className="text-gray-600">johndoe@example.com</p>
          <span className="inline-block mt-2 px-3 py-1 text-sm rounded-full bg-indigo-100 text-indigo-700">
            Admin
          </span>
        </div>
        <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-500">
          Edit Profile
        </button>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white p-6 shadow rounded-lg text-center">
          <h3 className="text-lg font-semibold text-gray-700">Total Blogs</h3>
          <p className="text-2xl font-bold text-indigo-600">15</p>
        </div>
        <div className="bg-white p-6 shadow rounded-lg text-center">
          <h3 className="text-lg font-semibold text-gray-700">Published</h3>
          <p className="text-2xl font-bold text-green-600">10</p>
        </div>
        <div className="bg-white p-6 shadow rounded-lg text-center">
          <h3 className="text-lg font-semibold text-gray-700">Drafts</h3>
          <p className="text-2xl font-bold text-yellow-600">5</p>
        </div>
      </div>

      {/* Recent Blogs */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Recent Blogs</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white shadow rounded-lg p-5 hover:shadow-md transition">
            <h3 className="font-semibold text-gray-800">Exploring the Future of AI</h3>
            <p className="text-sm text-gray-600 mt-2">A dive into how AI is shaping our world.</p>
            <span className="mt-3 inline-block px-3 py-1 text-xs font-medium rounded-full bg-green-100 text-green-700">
              Published
            </span>
          </div>

          <div className="bg-white shadow rounded-lg p-5 hover:shadow-md transition">
            <h3 className="font-semibold text-gray-800">Healthy Cooking Made Easy</h3>
            <p className="text-sm text-gray-600 mt-2">Quick tips for nutritious meals.</p>
            <span className="mt-3 inline-block px-3 py-1 text-xs font-medium rounded-full bg-yellow-100 text-yellow-700">
              Draft
            </span>
          </div>

          <div className="bg-white shadow rounded-lg p-5 hover:shadow-md transition">
            <h3 className="font-semibold text-gray-800">Top 10 Travel Destinations 2025</h3>
            <p className="text-sm text-gray-600 mt-2">Where to go for unforgettable experiences.</p>
            <span className="mt-3 inline-block px-3 py-1 text-xs font-medium rounded-full bg-green-100 text-green-700">
              Published
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
