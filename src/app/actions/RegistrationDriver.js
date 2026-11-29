"use server";

import { sendDriverRegistrationEmail } from "@/utils/sendRegistrationEmail";

export async function sendDriverRegistrationAction({
  name,
  address,
  email,
  phoneNumber,
  licenseNumber,
  vehicleMake,
  vehicleModel,
}) {
  if (
    !name ||
    !address ||
    !email ||
    !phoneNumber ||
    !licenseNumber ||
    !vehicleMake ||
    !vehicleModel
  ) {
    throw new Error("All fields are required.");
  }

  try {
    const emailResponse = await sendDriverRegistrationEmail(
      name,
      address,
      email,
      phoneNumber,
      licenseNumber,
      vehicleMake,
      vehicleModel
    );
    return { success: true, emailResponse };
  } catch (error) {
    console.log("Error sending email:", error);
    return { success: false, error: "Failed to send email." };
  }
}
