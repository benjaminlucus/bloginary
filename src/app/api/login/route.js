import { cookies } from 'next/headers';
import { User } from "@/models/User";
import { ApiResponse } from "@/utils/ApiResponse";
import { asyncHandler } from "@/utils/asyncHandler";
import { ApiError } from "@/utils/ApiError";
import { connectDB } from "@/db/connectDB";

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
    const { email, password } = await req.json();

    if ([email, password].some((field) => !field?.trim() === '')) {
        throw new ApiError(404, 'Field must not be empty!');
    }

    if (!(email || password)) {
       
        throw new ApiError(404, 'Email and Password is required!')
    }

    const user = await User.findOne({ email })
    if (!user) {
        throw new ApiError(404, 'User does not exist.')
    }


    const isPasswordCorrect = await user.isPasswordCorrect(password)
    if (!isPasswordCorrect) {
        throw new ApiError(404, 'Passwords incorrect!');
    }

    const { refreshToken, accessToken } = await generateRefreshAndAccessToken(user._id)
    const loggedinUser = await User.findById(user._id).select('-password -refreshToken');


    if (!loggedinUser) {
        throw new ApiError(500, 'Something went wrong while registering the user!');
    }

    const cookieStore = cookies();

    cookieStore.set('accessToken', accessToken, {
        httpOnly: true, // Makes the cookie inaccessible to client-side JavaScript
        secure: process.env.NODE_ENV === 'production', // Send only over HTTPS in production
        path: '/', // Accessible across the entire domain
    });
    cookieStore.set('refreshToken', refreshToken, {
        httpOnly: true, // Makes the cookie inaccessible to client-side JavaScript
        secure: process.env.NODE_ENV === 'production', // Send only over HTTPS in production
        path: '/', // Accessible across the entire domain
    });

    return Response.json(
        new ApiResponse(201, loggedinUser, "User created successfully"),
        { status: 201 }
    );
});
