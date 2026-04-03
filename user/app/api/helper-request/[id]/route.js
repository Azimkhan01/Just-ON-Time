import { NextResponse } from "next/server";
import connectDB from "@/lib/connectDB";
import HelperAssignedReport from "@/models/helperAssignedReport";

export async function GET(req, { params }) {
  try {
    await connectDB();

    const { id } = params; // reportId

    const request = await HelperAssignedReport.findOne({
      report: id,
    })
      .populate("helper", "name email")
      .populate("user", "name email");

    if (!request) {
      return NextResponse.json({
        status: false,
        message: "No request found",
      });
    }

    return NextResponse.json({
      status: true,
      request,
    });
  } catch (error) {
    console.log(error);
    return NextResponse.json({
      status: false,
      message: "Server error",
    });
  }
}