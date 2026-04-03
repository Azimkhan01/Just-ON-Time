const { prisma } = require("../lib/prisma");
const jwt = require("jsonwebtoken");

exports.login = async (req, res) => {
  try {
    const { email, name, picture } = req.body;

    if (!email) {
      return res.json({
        status: false,
        message: "Email required",
      });
    }

    // 1. Check if helper exists
    let user = await prisma.helper.findUnique({
      where: { email },
    });

    // 2. If not → create new helper
    if (!user) {
      user = await prisma.helper.create({
        data: {
          email,
          name: name || "",
          image: picture || "",
          phone: "",
          address: "",
          qualification: "",
        },
      });
    }

    // 3. Create JWT
    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      }
    );

    // 4. Set cookie
    res.cookie("token", token, {
      httpOnly: true, // can't access from JS (secure)
      secure: false,  // true in production (HTTPS)
      sameSite: "lax", // "none" if frontend/backend different domain
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    return res.json({
      status: true,
      user,
    });

  } catch (error) {
    console.log(error);
    return res.json({
      status: false,
      message: "Server error",
    });
  }
};