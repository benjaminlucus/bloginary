import { User } from "@/models/User";
import { ApiResponse } from "@/utils/ApiResponse";
import { getUserFromToken } from "@/utils/generateUserFromToken";

export const GET = async (req) => {
    const user = await getUserFromToken(req);
    if (user.role !== "superadmin") {
        return Response.json({ success: false, message: "Forbidden" }, { status: 403 });
    }

    const users = await User.find();

    return Response.json(
        new ApiResponse(201, users, "All users fetched successfully"),
        { status: 201 }
    );
};
