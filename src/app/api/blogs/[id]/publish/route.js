import { Blog } from "@/models/Blog";
import { connectDB } from "@/db/connectDB";
import { asyncHandler } from "@/utils/asyncHandler";
import { ApiError } from "@/utils/ApiError";
import { ApiResponse } from "@/utils/ApiResponse";
import { getUserFromToken } from "@/utils/generateUserFromToken";

export const PATCH = asyncHandler(async (req, { params }) => {
  await connectDB();
  const { id } = params;

  const blog = await Blog.findByIdAndUpdate(
    id,
    { status: "published", updatedAt: new Date() },
    { new: true }
  );

  if (!blog) throw new ApiError(404, "Blog not found");

  return Response.json(
    new ApiResponse(200, blog, "Blog published successfully"),
    { status: 200 }
  );
});
