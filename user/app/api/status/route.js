import connectDB from "@/lib/connectDB";
import Report from "@/models/Report";
import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";

export async function GET(req) {
  await connectDB();

  const token = req.cookies.get("token")?.value;

  if (!token) {
    return NextResponse.json({ message: "Token missing" }, { status: 401 });
  }

  try {
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // get query params
    const { searchParams } = new URL(req.url);

    const skip = parseInt(searchParams.get("skip")) || 0;
    const limit = parseInt(searchParams.get("limit")) || 10;

    // total count
    const size = await Report.countDocuments({ user: decoded.userId });

    // paginated data
    const reports = await Report.find({ user: decoded.userId })
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    return NextResponse.json({
      status: "Ok",
      size,
      skip,
      limit,
      reports
    });

  } catch (error) {
    console.log(error);

    return NextResponse.json(
      { message: "Invalid Token" },
      { status: 401 }
    );
  }
}

export async function POST(req) {
  await connectDB();

  const body = await req.json();
  const { reportId, userId } = body;

  // check if already exists
  const existing = await HelperAssignedReport.findOne({
    reportId,
    status: { $in: ["open", "assigned"] },
  });

  if (existing) {
    return NextResponse.json({
      status: false,
      message: "Already requested",
    });
  }

  // create request
  const newRequest = await HelperAssignedReport.create({
    reportId,
    userId,
    status: "open",
  });

  return NextResponse.json({
    status: true,
    request: newRequest,
  });
}