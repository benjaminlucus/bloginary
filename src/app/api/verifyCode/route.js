import { connectDB } from "@/db/connectDB";
import { User } from "@/models/User";
import { ApiError } from "@/utils/ApiError";
import { ApiResponse } from "@/utils/ApiResponse";
import { asyncHandler } from "@/utils/asyncHandler";
import { cookies } from "next/headers";

const generateRefreshAndAccessToken = async (userId) => {
    try {
        const user = await User.findById(userId);
        const accessToken = await user.generateAccessToken();
        const refreshToken = await user.generateRefreshToken();

        user.refreshToken = refreshToken;
        await user.save({ validateBeforeSave: false });

        return { accessToken, refreshToken };
    } catch (error) {
        throw new ApiError(500, 'Something went wrong while generating tokens!');
    }
}

export const POST = asyncHandler(async (req) => {
    await connectDB();

    const { email, code } = await req.json();

    const user = await User.findOne({
        email
    })

    if (!user) {
        throw new ApiError(404, 'User not-found');
    }

    const isCodeValid = user.verificationCode === code;
    const isCodeNotExpired = new Date(user.verificationCodeExpiry) > new Date();

    if (!isCodeNotExpired) throw new ApiError(400, "Code expired. Please register again.");
    if (!isCodeValid) throw new ApiError(400, "Invalid verification code.");



    user.isVerified = true
    user.verificationCode = undefined; // clear code
    user.verificationCodeExpiry = undefined; // clear expiry
    await user.save();

    const { refreshToken, accessToken } = await generateRefreshAndAccessToken(user._id)
    const createdUser = await User.findById(user._id).select('-password -refreshToken');

    if (!createdUser) {
        throw new ApiError(500, 'Something went wrong while registering the user!');
    }

    const cookieStore = cookies();
    cookieStore.set("accessToken", accessToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        path: "/",
        maxAge: 60 * 15,
    });
    cookieStore.set("refreshToken", refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        path: "/",
        maxAge: 60 * 60 * 24 * 7, // 1w in seconds
    });

    return Response.json(
        new ApiResponse(201, createdUser, "User verified successfully"),
        { status: 201 }
    );
});
