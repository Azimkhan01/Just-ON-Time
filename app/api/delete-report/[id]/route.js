import { NextResponse } from "next/server";
import connectDB from "@/lib/connectDB";
import Report from "@/models/Report";
import cloudinary from "@/lib/cloudinary";

export async function DELETE(req, { params }) {
  try {
    await connectDB();

    const report = await Report.findById(params.id);

    if (!report) {
      return NextResponse.json(
        { error: "Report not found" },
        { status: 404 }
      );
    }

    // Delete images from Cloudinary
    for (let img of report.images) {
      if (img.public_id) {
        await cloudinary.uploader.destroy(img.public_id);
      }
    }

    await Report.findByIdAndDelete(params.id);

    return NextResponse.json({ message: "Report deleted successfully" });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Delete failed" },
      { status: 500 }
    );
  }
}
