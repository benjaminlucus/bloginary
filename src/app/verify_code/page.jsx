"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function VerifyPage() {
  const [code, setCode] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const router = useRouter();

  // Load email once when page mounts
  useEffect(() => {
    const savedEmail = localStorage.getItem("pendingEmail");
    if (savedEmail) {
      setEmail(savedEmail);
    } else {
      alert("The user is not either registered or you are trying to access page that is not available!");
      router.push("/register"); // fallback if no email saved
    }
  }, [router]);

  const handleVerify = async (e) => {
    e.preventDefault();
    setLoading(true);

    const res = await fetch("/api/verifyCode", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, code }),
    });

    setLoading(false);
    const user = await res.json();

    if (res.ok) {
      localStorage.removeItem("pendingEmail"); // cleanup
      console.log(user.data.role)
      console.log(user)

      if (user.data.role === "admin") {
        router.push("/dashboard/admin");
      } else {
        router.push("/");
      }
    } else {
      alert(user.message || "Verification failed");
    }
  };

  const handleResend = async () => {
    setResendLoading(true);

    const res = await fetch("/api/resendVerificationCode", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });

    setResendLoading(false);

    if (res.ok) {
      alert("Verification code resent!");
    } else {
      const data = await res.json();
      alert(data.message || "Failed to resend code");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleVerify}
        className="bg-white shadow-md rounded px-8 pt-6 pb-8 w-96"
      >
        <h2 className="text-2xl font-bold mb-4 text-center">
          Verify Your Account
        </h2>
        <p className="text-sm mb-4 text-gray-600 text-center">
          Enter the verification code sent to <b>{email}</b>
        </p>

        <input
          type="text"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Enter code"
          className="border border-gray-300 rounded w-full px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />

        <button
          type="submit"
          disabled={loading}
          className="bg-blue-500 text-white w-full py-2 rounded hover:bg-blue-600 transition disabled:opacity-50"
        >
          {loading ? "Verifying..." : "Verify"}
        </button>

        <button
          type="button"
          onClick={handleResend}
          disabled={resendLoading}
          className="mt-4 bg-gray-500 text-white w-full py-2 rounded hover:bg-gray-600 transition disabled:opacity-50"
        >
          {resendLoading ? "Resending..." : "Resend Code"}
        </button>
      </form>
    </div>
  );
}
