import { validationResult } from "express-validator";

export const validateData = (req, res, next) => {
  try {
    const result = validationResult(req);
    if (!result.isEmpty()) {
      const errorMessage = result.array()[0]?.msg;
      if (errorMessage === "Email Address already exists") {
        return res.status(409).json({
          success: false,
          message: errorMessage,
        });
      }
      return res.status(400).json({
        success: false,
        message: errorMessage,
      });
    }
    next();
  } catch (error) {
    return error;
  }
};
