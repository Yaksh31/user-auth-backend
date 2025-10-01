import jwt from "jsonwebtoken";

export const generateToken = async (data, expireTime) => {
  try {
    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is not defined in env");
    }
    return jwt.sign(data, process.env.JWT_SECRET, { expiresIn: expireTime });
  } catch (error) {
    console.error("Error generating token:", error.message);
    throw error;
  }
};
