import { Blog } from "@/models/Blog";
import { getUserFromToken } from "@/utils/generateUserFromToken";

export const GET = async (req) => {
    const user = await getUserFromToken(req);
    const blogs = await Blog.find({ _id: user._id });
    return Response.json(
        new ApiResponse(200, blogs, "All user admin blogs fetched successfully"),
        { status: 200 }
    );
};  
