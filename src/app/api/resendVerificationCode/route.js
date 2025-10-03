import { connectDB } from "@/db/connectDB";
import { User } from "@/models/User";
import { ApiError } from "@/utils/ApiError";
import { ApiResponse } from "@/utils/ApiResponse";
import { asyncHandler } from "@/utils/asyncHandler";
import { sendVerificationEmail } from "../../../../helper/sendVerificationEmail";

export const POST = asyncHandler(async (req) => {
    await connectDB();

    const { email } = await req.json();

    const user = await User.findOne({ email });

    if (!user) throw new ApiError(404, "User not found! Please register first.");
    if (user.isVerified) throw new ApiError(400, "User is already verified");

    // Generate new code
    const verifyCode = Math.floor(10000 + Math.random() * 90000).toString();
    const verifyCodeExpiry = new Date(Date.now() + 3600000); // 1 hour

    user.verificationCode = verifyCode;
    user.verificationCodeExpiry = verifyCodeExpiry;
    await user.save();


    const emailResponse = await sendVerificationEmail(
        email,
        user.username,
        verifyCode
    );

    if (!emailResponse) {
        throw new ApiError(500, {}, 'Failed to send verification email')
    }

    // Send email (replace with your util)
    // await sendEmail(user.email, "Verify your account", `Your code: ${verifyCode}`);

    return Response.json(
        new ApiResponse(200, {}, "Verification code resent successfully"),
        { status: 200 }
    );
});
