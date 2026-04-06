import { NextResponse } from "next/server";
import connectDB from "@/lib/connectDB";
import Helper from "@/models/helper";
import nodemailer from "nodemailer";

export async function POST(req) {
  try {
    const { helperId, name, email, phone } = await req.json();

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
        <h2>New Appointment Request</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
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