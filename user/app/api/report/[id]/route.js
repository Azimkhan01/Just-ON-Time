// /api/report/[id]
import connectDB from "@/lib/connectDB";
import Report from "@/models/Report";
import HelperAssignedReport from "@/models/helperAssignedReport";
import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(req, { params }) {
  await connectDB();

  const report = await Report.findById(params.id).lean();

  if (!report) {
    return NextResponse.json({ message: "Not found" }, { status: 404 });
  }

  const assignment = await HelperAssignedReport.findOne({
    reportId: report._id,
  }).lean();

  let helperData = null;

  if (assignment?.helperId) {
    helperData = await prisma.helper.findUnique({
      where: { id: assignment.helperId },
    });
  }

  return NextResponse.json({
    report,
    assignment,
    helperData,
  });
}