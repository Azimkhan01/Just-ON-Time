const HelperAssignedReport = require("../model/HelperAssignedReport");
const report = require("../model/report");

exports.getReport = async (req, res) => {
  try {
    let { limit = 10, page = 1 } = req.query;

    // convert to number (IMPORTANT)
    limit = parseInt(limit);
    page = parseInt(page);

    const skip = (page - 1) * limit;

    const data = await report
      .find({})
      .skip(skip)
      .limit(limit);

    const total = await report.countDocuments();

    return res.json({
      status: true,
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      data,
    });
  } catch (error) {
    console.log(error);
    return res.json({
      status: false,
      message: "Server error",
    });
  }
};
exports.getReportById = async (req, res) => {
  try {
    const { id } = req.params;

    // 🔥 Validate MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        status: false,
        message: "Invalid report ID",
      });
    }

    const data = await report.findById(id);

    if (!data) {
      return res.status(404).json({
        status: false,
        message: "Report not found",
      });
    }

    return res.json({
      status: true,
      data,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      status: false,
      message: "Server error",
    });
  }
};

exports.getHelper = async (req, res) => {
  try {
    const { reportId } = req.params;
    // console.log(userId);
    
    if (!reportId) {
      return res.status(400).json({
        success: false,
        message: "Report ID is required",
      });
    }

    const   existing = await HelperAssignedReport.findOne({ reportId });
    // console.log(existing);
    
    return res.json({
      success: true,
      data: existing || null, // always consistent
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

exports.addHelper = async (req, res) => {
  try {
    console.log("srating ");
    
    const helperId = req.user.id;
    console.log(helperId);
    
    const { reportId } = req.body;

    // ✅ validation
    if (!reportId) {
      return res.status(400).json({
        success: false,
        message: "reportId and userId are required",
      });
    }

    // 🔍 find existing
    let existing = await HelperAssignedReport.findOne({ reportId });

    // ===============================
    // ❌ CASE 1: Already taken by OTHER helper
    // ===============================
    if (
      existing &&
      existing.helperId !== null &&
      existing.helperId !== helperId
    ) {
      return res.status(409).json({
        success: false,
        message: "Already taken by another helper",
        data: existing,
      });
    }

    // ===============================
    // 🟢 CASE 2: SAME helper clicking again
    // ===============================
    if (
      existing &&
      existing.helperId !== null &&
      existing.helperId === helperId
    ) {
      return res.json({
        success: true,
        message: "You already accepted this",
        data: existing,
      });
    }

    // ===============================
    // 🟡 CASE 3: EXISTS but helperId is null → ASSIGN
    // ===============================
    if (existing && existing.helperId === null) {
      // 🔥 ATOMIC UPDATE (IMPORTANT)
      const updated = await HelperAssignedReport.findOneAndUpdate(
        { reportId, helperId: null }, // only update if still null
        {
          helperId: helperId,
          status: "assigned",
        },
        { new: true }
      );

      // ❌ someone else took it meanwhile
      if (!updated) {
        const latest = await HelperAssignedReport.findOne({ reportId });

        return res.status(409).json({
          success: false,
          message: "Just taken by another helper",
          data: latest,
        });
      }

      return res.json({
        success: true,
        message: "Helper assigned",
        data: updated,
      });
    }

    // ===============================
    // 🆕 CASE 4: NO RECORD → CREATE
    // ===============================
    const newHelper = await HelperAssignedReport.create({
      reportId,
      userId,
      helperId,
      status: "assigned",
    });

    return res.json({
      success: true,
      message: "Helper assigned",
      data: newHelper,
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};