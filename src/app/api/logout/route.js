import { connectDB } from "@/db/connectDB";
import { User } from "@/models/User";
import { ApiResponse } from "@/utils/ApiResponse";
import { asyncHandler } from "@/utils/asyncHandler";
import { cookies } from 'next/headers';


export const GET = asyncHandler(async (req) => {
    await connectDB();
    const userId = req.headers.get("userFull")?._id;
    await User.findByIdAndUpdate(userId, {
        $set: {
            refreshToken: undefined
        }
    }, {
        new: true
    })

    cookies().delete("accessToken");
    cookies().delete("refreshToken");
    return Response.json(
        new ApiResponse(200, {}, "User loggedOut successfully."),
        { status: 200 }
    );
});
