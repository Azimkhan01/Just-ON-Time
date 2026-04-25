import { NextResponse } from "next/server";
import connectDB from "@/lib/connectDB";
import Helper from "@/models/helper";
import nodemailer from "nodemailer";

export async function POST(req) {
  try {
    const { helperId, name, email } = await req.json();

    await connectDB();

    // ✅ find helper
    const helper = await Helper.findById(helperId);

    if (!helper) {
      return NextResponse.json(
        { success: false, message: "Helper not found" },
        { status: 404 }
      );
    }

    // ✅ nodemailer setup
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // ✅ email content
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: helper.email,
      subject: "New Appointment Request",
      html: `
  <div style="font-family: Arial, sans-serif; background-color: #f4f6f8; padding: 20px;">
    
    <div style="max-width: 600px; margin: auto; background: #ffffff; border-radius: 10px; overflow: hidden; box-shadow: 0 4px 10px rgba(0,0,0,0.1);">
      
      <!-- 🔥 Header Image -->
      <img 
        src="https://unsplash.com/photos/a-smiling-cartoon-man-in-a-purple-hoodie-738Hb9JemNU" 
        alt="Appointment Banner" 
        style="width: 100%; height: auto;"
      />

      <!-- 🔥 Content -->
      <div style="padding: 20px;">
        <h2 style="color: #333; margin-bottom: 10px;">
          📅 New Appointment Request
        </h2>

        <p style="color: #555; font-size: 14px;">
          You have received a new appointment request. Details are below:
        </p>

        <div style="margin-top: 20px; padding: 15px; background: #f9fafb; border-radius: 8px;">
          <p style="margin: 5px 0;"><strong>Name:</strong> ${name}</p>
          <p style="margin: 5px 0;"><strong>Email:</strong> ${email}</p>
        </div>

        <!-- 🔥 Button -->
        <div style="text-align: center; margin-top: 25px;">
          <a 
            href="http://localhost:3000" 
            style="background: #4f46e5; color: #fff; padding: 10px 20px; text-decoration: none; border-radius: 6px; font-weight: bold;"
          >
            View Request
          </a>
        </div>
      </div>

      <!-- 🔥 Footer -->
      <div style="background: #f1f5f9; padding: 15px; text-align: center; font-size: 12px; color: #777;">
        <p style="margin: 0;">© ${new Date().getFullYear()} Your App Name</p>
        <p style="margin: 5px 0 0;">All rights reserved.</p>
      </div>

    </div>
  </div>
  `,
    });

    return NextResponse.json({
      success: true,
      message: "Appointment request sent",
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 }
    );
  }
}