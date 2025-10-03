import VerificationEmail from "../email/verificationEmail";
import { resend } from "../libs/resend";

export async function sendVerificationEmail(email, username, verifyCode) {
  try {
    await resend.emails.send({
      from: "Acme <onboarding@resend.dev>",
      to: email,
      subject: "Mist || Account Verification Code",
      react: <VerificationEmail username={username} otp={verifyCode} />,
    });

    return { success: true, message: "The email was sent successfully" };
  } catch (error) {
    console.error("Error sending verification email:", error);
    return { success: false, message: "Failed sending email" };
  }
}
