import mongoose from "mongoose";

const HelperAssignedReportSchema = new mongoose.Schema(
  {
    reportId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Report",
      required: true,
    },

    userId: {
      type: String,
      required: true,
    },

    helperId: {
      type: Number, // Prisma Helper id
      default: null,
    },

    status: {
      type: String,
      enum: ["open", "assigned", "completed"],
      default: "open",
    },
  },
  { timestamps: true }
);

export default mongoose.models.HelperAssignedReport ||
  mongoose.model("HelperAssignedReport", HelperAssignedReportSchema);