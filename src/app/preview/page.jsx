import { Preview } from "@react-email/preview";
import VerificationEmail from "../../../email/verificationEmail";

export default function EmailPreview() {
  return (
    <Preview>
      <VerificationEmail username="JohnDoe" otp="12345" />
    </Preview>
  );
}
