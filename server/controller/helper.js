const Helper = require("../model/helper");

exports.createHelper = async (req, res) => {
  try {
    console.log("starting");
      
    const userId = req.user.id; // ✅ from auth middleware
    console.log(userId);
    
    const {
      name,
      email,
      phone,
      qualification,
      yearsOfExperience,
      casesSolved,
      location,
      specialization,
      isAvailable,
    } = req.body;

    // ✅ validation
    if (
      !name ||
      !email ||
      !phone ||
      !qualification ||
      yearsOfExperience === undefined ||
      !location ||
      !location.city ||
      !location.state
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required fields",
      });
    }

    // ✅ check if helper already exists for this user
    const existingHelperByUser = await Helper.findOne({ helperId: userId });
    if (existingHelperByUser) {
      return res.status(400).json({
        success: false,
        message: "You have already created a helper profile",
      });
    }

    // ✅ check duplicate email
    const existingHelperByEmail = await Helper.findOne({ email });
    if (existingHelperByEmail) {
      return res.status(400).json({
        success: false,
        message: "Email already in use",
      });
    }

    // ✅ create helper
    const helper = await Helper.create({
      helperId: userId, // 🔥 attach user id here
      name,
      email,
      phone,
      qualification,
      yearsOfExperience,
      casesSolved,
      location,
      specialization,
      isAvailable,
    });

    return res.status(201).json({
      success: true,
      message: "Helper created successfully",
      data: helper,
    });
  } catch (error) {
    console.error("Create Helper Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};


// @desc   Get logged-in user's helper profile
// @route  GET /api/helper/me
// @access Private
exports.getHelperDetail = async (req, res) => {
  try {
    const userId = req.user.userId; // from auth middleware

    // ✅ find helper by user id
    const helper = await Helper.findOne({ helperId: userId });

    // ❌ if not found → show form
    if (!helper) {
      return res.status(200).json({
        success: true,
        exists: false, // 🔥 frontend will use this
        message: "Helper profile not found. Show form.",
      });
    }

    // ✅ if found → send data
    return res.status(200).json({
      success: true,
      exists: true, // 🔥 frontend will hide form
      message: "Helper profile found",
      data: helper,
    });
  } catch (error) {
    console.error("Get Helper Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};