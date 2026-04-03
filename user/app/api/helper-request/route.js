import connectDB from "@/lib/connectDB";
import HelperAssignedReport from "@/models/helperAssignedReport";
import Report from "@/models/Report";
import { NextResponse } from "next/server";

export async function POST(req) {
  await connectDB();

  try {
    const body = await req.json();
    const { reportId, userId } = body;

    // ✅ Validate input
    if (!reportId || !userId) {
      return NextResponse.json(
        { status: false, message: "Missing fields" },
        { status: 400 }
      );
    }

    // ✅ Check if report exists
    const report = await Report.findById(reportId);
    if (!report) {
      return NextResponse.json(
        { status: false, message: "Report not found" },
        { status: 404 }
      );
    }

    // ✅ Prevent duplicate request
    const existing = await HelperAssignedReport.findOne({
      reportId,
      status: { $in: ["open", "assigned"] },
    });

    if (existing) {
      return NextResponse.json({
        status: false,
        message: "Request already exists",
      });
    }

    // ✅ Create new request (OPEN state)
    const newRequest = await HelperAssignedReport.create({
      reportId,
      userId,
      status: "open",
    });

    return NextResponse.json({
      status: true,
      request: newRequest,
    });

  } catch (error) {
    console.log(error);

    return NextResponse.json(
      { status: false, message: "Server error" },
      { status: 500 }
    );
  }
}


