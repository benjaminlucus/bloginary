"use client"


import { useRouter } from "next/navigation";
import React from "react";
import { useState } from "react";

const SignupForm = () => {

    const [form, setForm] = useState({
        fullName: "",
        email: "",
        username: "",
        password: "",
        confirmPassword: "",
role: "user"
    })

    const router = useRouter()

    const onChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const onSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch("/api/user", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });

            const data = await res.json();
            console.log("User Submitted:", data);

            if (res.ok) {
                localStorage.setItem("pendingEmail", form.email); // Store email for verification step
                alert("User registered successfully!");
                setForm({
                    fullName: "",
                    email: "",
                    username: "",
                    password: "",
                    confirmPassword: "",
                    role: "user"
                });
                router.push(`/verify_code`);
            } else {
                alert("Error: " + data.message);
            }
        } catch (error) {
            console.error("Submit error:", error);
            alert("Something went wrong!");
        }
    };

    return (
        <section className=" min-h-screen flex items-center justify-center px-6">
            <div className="w-full max-w-md bg-gray-800 rounded-lg shadow-md p-6">
                {/* Logo */}
                <a href="#" className="flex items-center justify-center mb-6 text-2xl font-semibold text-white">
                    Bloginary
                </a>

                {/* Heading */}
                <h1 className="text-xl font-bold text-white mb-4">
                    Create an account
                </h1>

                {/* Form */}
                <form className="space-y-4" onSubmit={onSubmit}>
                    {/* Email */}
                    <div>
                        <label htmlFor="email" className="block mb-1 text-sm font-medium text-gray-900 dark:text-white">
                            Your email
                        </label>
                        <input
                            value={form.email}
                            onChange={onChange}
                            type="email"
                            id="email"
                            name="email"
                            placeholder="name@company.com"
                            required
                            className="w-full p-2.5 text-sm rounded-lg border bg-gray-50 dark:bg-gray-700 dark:text-white border-gray-300 dark:border-gray-600 focus:ring-primary-600 focus:border-primary-600"
                        />
                    </div>

                    <div>
                        <label htmlFor="fullName" className="block mb-1 text-sm font-medium text-gray-900 dark:text-white">
                            Your full name
                        </label>
                        <input
                            value={form.fullName}
                            onChange={onChange}
                            type="text"
                            id="fullName"
                            name="fullName"
                            placeholder="John Doe"
                            required
                            className="w-full p-2.5 text-sm rounded-lg border bg-gray-50 dark:bg-gray-700 dark:text-white border-gray-300 dark:border-gray-600 focus:ring-primary-600 focus:border-primary-600"
                        />
                    </div>

                    <div>
                        <label htmlFor="username" className="block mb-1 text-sm font-medium text-gray-900 dark:text-white">
                            Username
                        </label>
                        <input
                            value={form.username}
                            onChange={onChange}
                            type="text"
                            id="username"
                            name="username"
                            placeholder="johndoe00"
                            required
                            className="w-full p-2.5 text-sm rounded-lg border bg-gray-50 dark:bg-gray-700 dark:text-white border-gray-300 dark:border-gray-600 focus:ring-primary-600 focus:border-primary-600"
                        />
                    </div>

                    {/* Password */}
                    <div>
                        <label htmlFor="password" className="block mb-1 text-sm font-medium text-gray-900 dark:text-white">
                            Password
                        </label>
                        <input
                            value={form.password}
                            onChange={onChange}
                            type="password"
                            id="password"
                            name="password"
                            placeholder="••••••••"
                            required
                            className="w-full p-2.5 text-sm rounded-lg border bg-gray-50 dark:bg-gray-700 dark:text-white border-gray-300 dark:border-gray-600 focus:ring-primary-600 focus:border-primary-600"
                        />
                    </div>

                    {/* Confirm Password */}
                    <div>
                        <label htmlFor="confirmPassword" className="block mb-1 text-sm font-medium text-gray-900 dark:text-white">
                            Confirm password
                        </label>
                        <input
                            value={form.confirmPassword}
                            onChange={onChange}
                            type="password"
                            id="confirmPassword"
                            name="confirmPassword"
                            placeholder="••••••••"
                            required
                            className="w-full p-2.5 text-sm rounded-lg border bg-gray-50 dark:bg-gray-700 dark:text-white border-gray-300 dark:border-gray-600 focus:ring-primary-600 focus:border-primary-600"
                        />
                    </div>

                    <div>
                        <label
                            htmlFor="role"
                            className="block mb-1 text-sm font-medium text-gray-900 dark:text-white"
                        >
                            Select role
                        </label>
                        <select
                            id="role"
                            name="role"
                            value={form.role}
                            onChange={onChange}
                            className="w-full p-2.5 text-sm rounded-lg border bg-gray-50 dark:bg-gray-700 dark:text-white border-gray-300 dark:border-gray-600 focus:ring-primary-600 focus:border-primary-600"
                        >
                            <option value="user">User</option>
                            <option value="admin">Admin</option>
                        </select>
                    </div>


                    {/* Submit */}
                    <button
                        type="submit"
                        className="w-full py-2.5 px-5 text-sm font-medium text-white rounded-lg bg-primary-600 hover:bg-primary-700 focus:ring-4 focus:ring-primary-300 dark:bg-primary-600 dark:hover:bg-primary-700"
                    >
                        Create an account
                    </button>

                    {/* Footer link */}
                    <p className="text-sm text-gray-500 dark:text-gray-400 text-center">
                        Already have an account?{" "}
                        <a href="/login" className="font-medium text-primary-600 hover:underline dark:text-primary-500">
                            Login here
                        </a>
                    </p>
                </form>
            </div>
        </section>
    );
};

export default SignupForm;
