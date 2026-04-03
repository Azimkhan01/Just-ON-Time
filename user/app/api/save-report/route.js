import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import connectDB from "@/lib/connectDB";
import Report from "@/models/Report";
import cloudinary from "@/lib/cloudinary";

export async function POST(req) {
  try {
    await connectDB();

    /* -------------------------
       GET USER FROM TOKEN
    -------------------------- */

    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if (!token) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }
        // console.log("the secret is :",process.env.JWT_SECRET);
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const userId = decoded.userId;

    /* -------------------------
       GET FORM DATA
    -------------------------- */

    const formData = await req.formData();

    const description = formData.get("description");
    const heading = formData.get("heading");
    const aiDescription = formData.get("aiDescription");

    const questions = JSON.parse(formData.get("questions"));
    const answers = JSON.parse(formData.get("answers"));

    const file = formData.get("image");

    let uploadedImages = [];

    if (file && file.size > 0) {
      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);

      const uploadResponse = await new Promise((resolve, reject) => {
        cloudinary.uploader
          .upload_stream({ folder: "reports" }, (error, result) => {
            if (error) reject(error);
            else resolve(result);
          })
          .end(buffer);
      });

      uploadedImages.push({
        url: uploadResponse.secure_url,
        public_id: uploadResponse.public_id,
      });
    }

    /* -------------------------
       SAVE REPORT WITH USER ID
    -------------------------- */

    const newReport = await Report.create({
      user: userId, // 🔥 IMPORTANT
      description,
      heading,
      aiDescription,
      questions,
      answers,
      images: uploadedImages,
    });

    return NextResponse.json(
      { message: "Report saved", data: newReport },
      { status: 201 }
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Failed to save report" },
      { status: 500 }
    );
  }
}
