import { Blog } from "@/models/Blog";
import { connectDB } from "@/db/connectDB";
import { asyncHandler } from "@/utils/asyncHandler";
import { ApiError } from "@/utils/ApiError";
import { ApiResponse } from "@/utils/ApiResponse";

export const DELETE = asyncHandler(async (req, { params }) => {
    await connectDB();
    const { id } = params;

    const blog = await Blog.findByIdAndDelete(id);

    if (!blog) throw new ApiError(404, "Blog not found");

    return Response.json(
        new ApiResponse(200, blog, "Blog deleted successfully"),
        { status: 200 }
    );
});
