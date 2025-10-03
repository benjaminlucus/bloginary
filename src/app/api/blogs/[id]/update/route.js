import { Blog } from "@/models/Blog";
import { connectDB } from "@/db/connectDB";
import { asyncHandler } from "@/utils/asyncHandler";
import { ApiError } from "@/utils/ApiError";
import { ApiResponse } from "@/utils/ApiResponse";

export const PATCH = asyncHandler(async (req, { params }) => {
  await connectDB();
  const { id } = params;

  if (!id) throw new ApiError(400, "Blog ID is required");

  const body = await req.json();

  // collect only provided fields
  const updates = {};
  if (body.title) updates.title = body.title;
  if (body.content) updates.content = body.content;
  if (body.category) updates.category = body.category;
  if (body.description) updates.description = body.description;
  updates.updatedAt = new Date();

  if (Object.keys(updates).length === 1) {
    // only updatedAt, no other field
    throw new ApiError(400, "At least one field is required to update");
  }

  const blog = await Blog.findByIdAndUpdate(id, updates, { new: true });

  if (!blog) throw new ApiError(404, "Blog not found");

  return Response.json(
    new ApiResponse(200, blog, "Blog updated successfully"),
    { status: 200 }
  );
});
