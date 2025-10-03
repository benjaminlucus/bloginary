import { ApiResponse } from "@/utils/ApiResponse";
import { asyncHandler } from "@/utils/asyncHandler";
import { ApiError } from "@/utils/ApiError";
import { connectDB } from "@/db/connectDB";
import { Blog } from "@/models/Blog";

export const GET = asyncHandler(async (req) => {
    await connectDB();

    const blog = await Blog.find().sort({ createdAt: -1 });

    return Response.json(
        new ApiResponse(200, blog, "Fetched Blogs successfully"),
        { status: 200 }
    );
});
