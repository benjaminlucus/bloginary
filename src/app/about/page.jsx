"use client";

export default function AboutPage() {
  return (
    <main className="main min-h-screen flex flex-col items-center justify-center px-6 py-12">
      <section className="max-w-3xl text-center space-y-6">
        <h1 className="text-4xl font-bold">About Us</h1>
        <p className="text-lg text-[var(--softTextColor)]">
          Welcome to <span className="font-semibold">Bloginary</span> — a place
          where ideas come alive. Our mission is to empower creators and readers
          by providing a clean, simple, and powerful blogging experience.
        </p>
        <p className="text-lg text-[var(--softTextColor)]">
          Whether you want to share your personal stories, technical tutorials,
          or creative insights, Bloginary makes it easy to connect with the
          world.
        </p>
      </section>
    </main>
  );
}
