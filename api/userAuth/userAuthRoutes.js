import express from "express";
const router = express.Router();
import {
  signUpController,
  loginController,
  forgotPasswordController,
  resetPasswordController,
  refreshTokenController,
} from "./userAuthController.js";
import {
  signUpDataValidation,
  loginDataValidation,
  resetPasswordDataValidation,
} from "./userAuthDataValidation.js";
import { validateData } from "../../middleware/validateData.js";
import { authenticateToken } from "../../middleware/authenticate.js";

router.post("/signup", signUpDataValidation, validateData, signUpController);
router.post("/login", loginDataValidation, validateData, loginController);
router.post("/forgotPassword", forgotPasswordController);
router.post(
  "/resetPassword",
  authenticateToken,
  resetPasswordDataValidation,
  validateData,
  resetPasswordController
);

router.post("/logout", (req, res) => {
  res.status(200).clearCookie("accessToken").clearCookie("refreshToken").json({
    success: true,
    message: "Logout Successfully",
  });
});

router.post("/refresh-token", authenticateToken, refreshTokenController);

export default router;
