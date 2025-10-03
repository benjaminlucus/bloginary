import { Blog } from "@/models/Blog";
import { ApiResponse } from "@/utils/ApiResponse";
import { asyncHandler } from "@/utils/asyncHandler";
import { ApiError } from "@/utils/ApiError";
import { connectDB } from "@/db/connectDB";
import { getUserFromToken } from "@/utils/generateUserFromToken";

export const POST = asyncHandler(async (req) => {
    await connectDB();
    const { title, description, author, category, content } = await req.json();

    if ([title, description, author, category, content].some((field) => !field?.trim())) {
        throw new ApiError(404, 'Field must not be empty!');
    }

    const user = await getUserFromToken(req);
    console.log("user",user)

    const blog = await Blog.create({ title, description, author, category: category.toLowerCase(), content, owner: user._id });

    return Response.json(
        new ApiResponse(201, blog, "Blog created successfully"),
        { status: 201 }
    );
});
