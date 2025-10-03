import { User } from "@/models/User";
import { ApiResponse } from "@/utils/ApiResponse";
import { asyncHandler } from "@/utils/asyncHandler";
import { ApiError } from "@/utils/ApiError";
import { connectDB } from "@/db/connectDB";
import { sendVerificationEmail } from "../../../../helper/sendVerificationEmail";

export const POST = asyncHandler(async (req) => {
    await connectDB();
    const { email, password, username, fullName, confirmPassword, role } = await req.json();

    if ([email, password, username, fullName, confirmPassword, role].some((field) => !field?.trim())) {
        throw new ApiError(404, 'Field must not be empty!');
    }

    if (password !== confirmPassword) {
        throw new ApiError(404, 'Passwords do not match');
    }

    const existingUser = await User.findOne({
        $or: [{ email }, { username }]
    })

    // console.log('Existig user object: ', existingUser) // Just for a curiousity.
    const verifyCode = Math.floor(10000 + Math.random() * 90000).toString();
    const verifyCodeExpiry = new Date(Date.now() + 3600000); // 1 hour from now

    if (existingUser) {
        if (existingUser.isVerified) {
            throw new ApiError(404, 'User Already exists. Check your email and username')
        } else {
            existingUser.password = password;
            existingUser.username = username;
            existingUser.email = email;
            existingUser.fullName = fullName;
            existingUser.role = role;
            existingUser.verificationCode = verifyCode;
            existingUser.verificationCodeExpiry = verifyCodeExpiry;
            await existingUser.save();
        }
    } else {
        await User.create({ email, password, username, fullName, verificationCode: verifyCode, verificationCodeExpiry: verifyCodeExpiry, role });
    }

    const emailResponse = await sendVerificationEmail(
        email,
        username,
        verifyCode
    )

    if (!emailResponse) {
        throw new ApiError(500, {}, 'Failed to send verification email')
    }

    return Response.json(
        new ApiResponse(201, {}, "User created successfully"),
        { status: 201 }
    );
});
