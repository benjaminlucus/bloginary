"use client";
import React, { useState } from "react";
import SocialButton from "@/components/SocilaButtons";
// Import icons
import GoogleIcon from "../../../public/icons/GoogleIcon";
import { signIn } from 'next-auth/react'
//Pending: 
export default function LoginForm() {

  const [form, setForm] = useState({
    email: "",
    password: "",
  })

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
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      console.log("Login user", data);

      if (res.ok) {
        alert("User loggedin successfully!");
        setForm({
          email: "",
          password: "",
        });
      } else {
        alert("Error: " + data.message);
      }
    } catch (error) {
      console.error("Submit error:", error);
      alert("Something went wrong!");
    }
  };

  return (
    <div className="flex min-h-screen flex-col justify-center px-6 lg:px-8 ">
      <div className="sm:mx-auto sm:w-full sm:max-w-sm">
        <h2 className="mt-10 text-center text-2xl font-bold tracking-tight">
          Sign in to your account
        </h2>
      </div>

      <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">

        <form className="space-y-6" onSubmit={onSubmit}>
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium"
            >
              Email address
            </label>
            <input
              value={form.email}
              onChange={onChange}
              id="email"
              name="email"
              type="email"
              required
              className="mt-2 block w-full outline-1 rounded-md bg-white/5 px-3 py-1.5 placeholder-gray-500 
                         focus:outline-indigo-500"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium"
            >
              Password
            </label>
            <input
              value={form.password}
              onChange={onChange}
              id="password"
              name="password"
              type="password"
              required
              className="mt-2 block outline-1 w-full rounded-md bg-white/5 px-3 py-1.5 placeholder-gray-500 
                         focus:outline-indigo-500"
            />
          </div>

          <button
            type="submit"
            className="flex w-full justify-center rounded-md bg-indigo-500 px-3 py-1.5 
                       font-semibold text-white hover:bg-indigo-400 focus:outline-indigo-500"
          >
            Sign in
          </button>
        </form>

        <p className="mt-6 text-center text-sm">
          Not a member?{" "}
          <a
            href="#"
            className="font-semibold text-indigo-400 hover:text-indigo-300"
          >
            Create an account
          </a>
        </p>

        {/* Divider with "or" */}
        {/* <div className="mt-8 flex items-center">
          <div className="flex-grow border-t border-gray-300" />
          <span className="mx-4 text-sm text-gray-500">or</span>
          <div className="flex-grow border-t border-gray-300" />
        </div> */}

        {/* Social login buttons */}
        {/* <div className="mt-6 flex flex-col gap-5  w-full items-center">
          <SocialButton onClick={() => signIn("google")} icon={<GoogleIcon />} label="Continue with Google" />
          <SocialButton onClick={() => signIn("github")} icon={<GoogleIcon />} label="Continue with Github" />
        </div> */}
      </div>
    </div>
  );
}
