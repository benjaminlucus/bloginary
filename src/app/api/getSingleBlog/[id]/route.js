import { Blog } from "@/models/Blog";
import { connectDB } from "@/db/connectDB";
import { ApiResponse } from "@/utils/ApiResponse";
import { asyncHandler } from "@/utils/asyncHandler";
import { ApiError } from "@/utils/ApiError";

export const GET = asyncHandler(async (req, { params }) => {
  await connectDB();
  // console.log(params)
  const blog = await Blog.findById(params.id);

  if (!blog) {
    throw new ApiError(404, "Blog not found");
  }

  return Response.json(
    new ApiResponse(200, blog, "Blog fetched successfully"),
    { status: 200 }
  );
});