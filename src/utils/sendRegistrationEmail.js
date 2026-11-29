import nodemailer from "nodemailer";

if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
  throw new Error(
    "EMAIL_USER and EMAIL_PASS environment variables are required."
  );
}

// Configure the transporter
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const emailFrom = process.env.EMAIL_USER;
const emailTo = process.env.EMAIL_TO || process.env.EMAIL_USER;

export async function sendDriverRegistrationEmail(
  name,
  address,
  email,
  phoneNumber,
  licenseNumber,
  vehicleMake,
  vehicleModel
) {
  const mailOptions = {
    from: emailFrom, // Your email
    replyTo: email, // User's email
    to: emailTo,
    subject: `New Driver Registration - ${name}`,
    text: `Hello Bruz Team,\n\nA new driver registration has been submitted by ${name} (${email}).\n\nDetails:\n- Name: ${name}\n- Address: ${address}\n- Phone Number: ${phoneNumber}\n- Driver's License Number: ${licenseNumber}\n- Vehicle Make: ${vehicleMake}\n- Vehicle Model: ${vehicleModel}\n\nPlease review this registration and contact the applicant for the next steps.`,
    html: `
       <div style="background-color: #FFFAEB; color: #000; font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #FFB31F; border-radius: 10px;">
          <div style="text-align: center; margin-bottom: 20px;">
            <img src="https://i.ibb.co/T8FX8Hc/logo.png" alt="Bruz Logo" style="max-width: 100%; height: auto;" />
          </div>
          <h2 style="color: #FFB31F; text-align: center;">New Driver Registration</h2>
          <p style="font-size: 16px; line-height: 1.5; color: #000;">
            Hello Bruz Team,
          </p>
          <p style="font-size: 16px; line-height: 1.5; color: #000;">
            A new driver registration has been submitted by <a href="mailto:${email}" style="color: #FFB31F; text-decoration: none;">${name}</a>. Please review the details below:
          </p>
          <p style="font-size: 16px; line-height: 1.5; color: #000;">
            <strong>Registration Details:</strong><br/>
            <strong>Name:</strong> ${name}<br/>
            <strong>Email:</strong> <a href="mailto:${email}" style="color: #FFB31F; text-decoration: none;">${email}</a><br/>
            <strong>Address:</strong> ${address}<br/>
            <strong>Phone Number:</strong> ${phoneNumber}<br/>
            <strong>Driver's License Number:</strong> ${licenseNumber}<br/>
            <strong>Vehicle Make:</strong> ${vehicleMake}<br/>
            <strong>Vehicle Model:</strong> ${vehicleModel}
          </p>
          <p style="font-size: 16px; line-height: 1.5; color: #000;">
            Please contact the applicant to proceed with the next steps in the registration process.
          </p>
          <hr style="border-top: 1px solid #FFB31F;" />
          <p style="font-size: 14px; line-height: 1.5; color: #000;">
            Best Regards,<br/>
            <span style="color: #FFB31F;">${name}</span><br/>
            <small>Submitted via Bruz Driver Registration Form</small>
          </p>
       </div>
    `,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log("Email sent: ", info.response);
    return info;
  } catch (error) {
    console.error("Error sending email:", error);
    throw error;
  }
}
