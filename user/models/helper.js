const mongoose = require("mongoose");

const helperSchema = new mongoose.Schema(
  {
    helperId: {
      type: String,
      required: true,
      unique: true, // one helper per user
      index: true,  // ✅ faster lookup
    },

    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },

    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/.+\@.+\..+/, "Please use a valid email"],
    },

    phone: {
      type: String,
      required: [true, "Phone number is required"],
      match: [/^[0-9]{10}$/, "Phone number must be 10 digits"],
    },

    qualification: {
      type: String,
      required: [true, "Qualification is required"],
    },

    yearsOfExperience: {
      type: Number,
      required: [true, "Experience is required"],
      min: [0, "Experience cannot be negative"],
    },

    casesSolved: {
      type: Number,
      default: 0,
      min: [0, "Cases solved cannot be negative"],
    },

    location: {
      city: {
        type: String,
        required: true,
        trim: true,
      },
      state: {
        type: String,
        required: true,
        trim: true,
      },
      country: {
        type: String,
        default: "India",
      },
    },

    specialization: {
      type: [String],
      default: [],
    },

    isAvailable: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);


// ✅ 🔥 VERY IMPORTANT FIX (prevents OverwriteModelError in Next.js)
module.exports =
  mongoose.models.Helper || mongoose.model("Helper", helperSchema);