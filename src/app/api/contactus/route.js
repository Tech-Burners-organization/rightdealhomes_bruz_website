import dbConnect from "@/utils/dbConnect";
import ContactUsUser from "@/models/ContactUsUser";
import { NextResponse } from "next/server";

export async function POST(req) {
  await dbConnect();

  try {
    const body = await req.json();
    const { name, email, subject, message, role } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    // Check if the user already exists
    const existingUser = await ContactUsUser.findOne({ email });
    if (existingUser) {
      return NextResponse.json(
        {
          success: false,
          error: "You have already sent a message once using this email.",
        },
        { status: 400 }
      );
    }

    const user = new ContactUsUser({
      name,
      email,
      subject,
      role,
      message,
    });

    await user.save();

    return NextResponse.json(
      { success: true, data: user },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error occurred:", error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 400 }
    );
  }
}
