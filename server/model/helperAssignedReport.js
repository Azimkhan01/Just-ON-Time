const mongoose = require("mongoose");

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

module.exports =   mongoose.models.HelperAssignedReport ||
  mongoose.model("HelperAssignedReport", HelperAssignedReportSchema);