import jwt from "jsonwebtoken";
import db from "../config/db.js";

export const protectRoute = async (req, res, next) => {
  try {
    // Get Token From Cookie
    const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized. Please login first.",
      });
    }

    // Verify Token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Find User
    const [rows] = await db.execute(
      "SELECT id, username, email, bio, profile_pic FROM users WHERE id = ?",
      [decoded.id]
    );

    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    // Save User In Request
    req.user = rows[0];

    next();

  } catch (error) {
    console.error(error);

    return res.status(401).json({
      success: false,
      message: "Invalid or Expired Token",
    });
  }
};