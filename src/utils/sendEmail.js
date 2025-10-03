import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendEmail(to, subject, htmlContent) {
  try {
    const data = await resend.emails.send({
      from: "onboarding@resend.dev", // should be verified in Resend dashboard
      to,
      subject,
      html: htmlContent,
    });

    return data;
  } catch (error) {
    console.error("Error sending email:", error);
    throw new Error("Email not sent");
  }
}
