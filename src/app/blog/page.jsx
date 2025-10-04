// app/blog/page.tsx (This is now a Server Component by default)
import { Suspense } from "react";
import BlogContent from "@/components/BlogContent";// Import the new client component

export default function BlogPage() {
  // The Suspense boundary prevents the server from trying to render
  // the BlogContent (which uses useSearchParams) until the client is ready.
  return (
    <Suspense fallback={<p className="p-4 text-center">Loading blog content...</p>}>
      <BlogContent />
    </Suspense>
  );
}