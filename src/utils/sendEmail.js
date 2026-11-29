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

export async function sendContactUserEmail(name, email, subject, message) {
  const mailOptions = {
    from: emailFrom, // your email
    replyTo: email, // user email
    to: emailTo,
    subject: `${subject || "No Subject"} - Message from ${name}`,
    text: `Hello Bruz Team,\n\nYou have received a message from ${name} (${email}):\n\n${message}`,
    html: `
       <div style="background-color: #FFFAEB; color:#000; font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #FFB31F; border-radius: 10px;">
          <div style="text-align: center; margin-bottom: 20px;">
            <img src="https://i.ibb.co/T8FX8Hc/logo.png" alt="Bruz Logo" style="max-width: 100%; height: auto;" />
          </div>
          <h2 style="color: #FFB31F; text-align: center;">Hello, BruzTeam!</h2>
          <p style="font-size: 16px; line-height: 1.5; color: #000;">
            You have received a message from <a href="mailto:${email}" style="color: #FFB31F; text-decoration: none;">${name}</a>.
          </p>
          <p style="font-size: 16px; line-height: 1.5; color: #000;">
            <strong>Message:</strong><br/>
            ${message}
          </p>
          <hr style="border-top: 1px solid #FFB31F;" />
          <p style="font-size: 14px; line-height: 1.5; color: #000;">
            Best Regards,<br/>
            <span style="color: #FFB31F;">${name}</span>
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

export async function sendPartnerRegistrationEmail(
  name,
  businessType,
  address,
  email,
  phoneNumber,
  message
) {
  const mailOptions = {
    from: emailFrom,
    replyTo: email,
    to: emailTo,
    subject: `New Partner Registration - ${name}`,
    text: `Hello Bruz Team,\n\nA new partner registration has been submitted by ${name} (${email}).\n\nDetails:\n- Name: ${name}\n- Business Type: ${businessType}\n- Address: ${address}\n- Phone Number: ${phoneNumber}\n- Message: ${message}\n\nPlease review this registration and contact the applicant for the next steps.`,
    html: `
       <div style="background-color: #FFFAEB; color: #000; font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #FFB31F; border-radius: 10px;">
          <div style="text-align: center; margin-bottom: 20px;">
            <img src="https://i.ibb.co/T8FX8Hc/logo.png" alt="Bruz Logo" style="max-width: 100%; height: auto;" />
          </div>
          <h2 style="color: #FFB31F; text-align: center;">New Partner Registration</h2>
          <p style="font-size: 16px; line-height: 1.5; color: #000;">
            Hello Bruz Team,
          </p>
          <p style="font-size: 16px; line-height: 1.5; color: #000;">
            A new partner registration has been submitted by <a href="mailto:${email}" style="color: #FFB31F; text-decoration: none;">${name}</a>. Please review the details below:
          </p>
          <p style="font-size: 16px; line-height: 1.5; color: #000;">
            <strong>Registration Details:</strong><br/>
            <strong>Name:</strong> ${name}<br/>
            <strong>Business Type:</strong> ${businessType}<br/>
            <strong>Email:</strong> <a href="mailto:${email}" style="color: #FFB31F; text-decoration: none;">${email}</a><br/>
            <strong>Address:</strong> ${address}<br/>
            <strong>Phone Number:</strong> ${phoneNumber}<br/>
            <strong>Message:</strong><br/>${message}
          </p>
          <p style="font-size: 16px; line-height: 1.5; color: #000;">
            Please contact the applicant to proceed with the next steps in the partnership process.
          </p>
          <hr style="border-top: 1px solid #FFB31F;" />
          <p style="font-size: 14px; line-height: 1.5; color: #000;">
            Best Regards,<br/>
            <span style="color: #FFB31F;">${name}</span><br/>
            <small>Submitted via Bruz Partner Registration Form</small>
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
