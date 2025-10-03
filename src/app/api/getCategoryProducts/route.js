import { Blog } from "@/models/Blog";
import { connectDB } from "@/db/connectDB";
import { ApiResponse } from "@/utils/ApiResponse";
import { asyncHandler } from "@/utils/asyncHandler";
import { ApiError } from "@/utils/ApiError";

export const GET = asyncHandler(async (request, res) => {
  await connectDB();

  //  console.log("GET /api/getCategoryProducts called");
  // console.log("Request URL:", request.url);

  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  // console.log("Category from query params:", category);

  if (!category) {
    throw new ApiError(400, "Category query parameter is required");
  }

  const categoryBlogs = await Blog.find({ category: { $regex: `^${category}$`, $options: "i" } });

  if (!categoryBlogs || categoryBlogs.length === 0) {
    throw new ApiError(404, "No blogs found for this category");
  }

  return Response.json(
    new ApiResponse(200, categoryBlogs, "Blogs fetched successfully"),
    { status: 200 }
  );
});