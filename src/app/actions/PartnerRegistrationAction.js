"use server";

import { sendPartnerRegistrationEmail } from "@/utils/sendEmail";

export async function sendPartnerRegistrationAction({
  name,
  businessType,
  address,
  email,
  phoneNumber,
  message,
}) {
  if (
    !name ||
    !businessType ||
    !address ||
    !email ||
    !phoneNumber ||
    !message
  ) {
    throw new Error("All fields are required.");
  }

  try {
    const emailResponse = await sendPartnerRegistrationEmail(
      name,
      businessType,
      address,
      email,
      phoneNumber,
      message
    );
    return { success: true, emailResponse };
  } catch (error) {
    console.log("Error sending email:", error);
    return { success: false, error: "Failed to send email." };
  }
}
