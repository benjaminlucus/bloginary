"use client";

export default function ContactPage() {
  return (
    <main className="main min-h-screen flex flex-col items-center justify-center px-6 py-12">
      <section className="max-w-2xl w-full space-y-6">
        <h1 className="text-4xl font-bold text-center">Contact Us</h1>
        <p className="text-lg text-center text-[var(--softTextColor)]">
          Have questions, feedback, or ideas? We'd love to hear from you.
        </p>

        <form className="space-y-4">
          <div>
            <label className="block mb-1 font-medium">Your Name</label>
            <input
              type="text"
              placeholder="John Doe"
              className="w-full p-3 rounded-md bg-[var(--softBgColor)] text-[var(--textColor)] outline-none"
              required
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Your Email</label>
            <input
              type="email"
              placeholder="name@example.com"
              className="w-full p-3 rounded-md bg-[var(--softBgColor)] text-[var(--textColor)] outline-none"
              required
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Message</label>
            <textarea
              rows="5"
              placeholder="Write your message here..."
              className="w-full p-3 rounded-md bg-[var(--softBgColor)] text-[var(--textColor)] outline-none"
              required
            ></textarea>
          </div>

          <button
            type="submit"
            className="button w-full py-3 rounded-md font-semibold hover:opacity-90 transition"
          >
            Send Message
          </button>
        </form>
      </section>
    </main>
  );
}
