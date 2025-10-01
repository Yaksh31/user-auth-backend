import generatePassword from "generate-password";
import { comparePassword, hashPassword } from "../../utils/encryption.js";
import { sendEmail } from "../../utils/nodeMailerTransporter.js";
import {
  signUpRepo,
  loginRepo,
  forgotPasswordRepo,
  resetPasswordRepo,
} from "./userAuthRepo.js";
import { generateToken } from "../../utils/commonFunction.js";

export const signUpService = async (data) => {
  try {
    const { firstName, lastName, email } = data;
    const password = generatePassword.generate({
      length: 12,
      numbers: true,
      symbols: true,
      uppercase: true,
      lowercase: true,
    });

    data.password = await hashPassword(password);
    const response = await signUpRepo(data);

    await sendEmail({
      to: email,
      subject: "Account Created Successfully",
      body: `
      <h2>Welcome, ${firstName} ${lastName}!</h2>
      <p>Your account has been successfully created.</p>
      <p><b>Username:</b> ${email}</p>
      <p><b>Password:</b> ${password}</p>
      <p>Thank you for joining us!</p>
    `,
    });

    return response;
  } catch (error) {
    throw new Error(error.message || "Something went wrong in signUpService");
  }
};

export const loginService = async (data) => {
  try {
    const { userName, password } = data;
    const response = await loginRepo({ userName });
    const { userId, password: dbPassword, ...userData } = response;

    const isPasswordValid = await comparePassword(password, dbPassword);

    if (!isPasswordValid) {
      const err = new Error("Invalid username or password");
      err.code = 401;
      throw err;
    }

    const accessToken = await generateToken({ userId, email: userName }, "5h");
    const refreshToken = await generateToken(
      { userId, email: userName },
      "48h"
    );

    return {
      message: "Login Successfully",
      accessToken,
      refreshToken,
      ...userData,
    };
  } catch (error) {
    throw error;
  }
};

export const forgotPasswordService = async (data) => {
  try {
    const { email } = data;
    const { userId, firstName } = await forgotPasswordRepo(email);

    const resetToken = await generateToken({ userId, email }, "1h");

    await sendEmail({
      to: email,
      subject: "Password Reset Link",
      body: ` <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
        <h2 style="color: #2c3e50;">Password Reset Request</h2>
        <p>Hi <strong>${firstName || "User"}</strong>,</p>
        <p>We received a request to reset your password.</p>
        <p>Here is your reset token (valid for 1 hour):</p>
        <p style="font-size: 16px; font-weight: bold; color: #e74c3c;">${resetToken}</p>
        <p>Send this token along with your new password to the <code>/resetPassword</code> API.</p>
        <br>
        <p>Thank you</p>
      </div>
      `,
    });

    return {
      message: "Password reset link sent Successfully",
    };
  } catch (error) {
    throw error;
  }
};

export const resetPasswordService = async (data) => {
  try {
    const { password, email } = data;
    const hashedPassword = await hashPassword(password);
    const response = await resetPasswordRepo({ hashedPassword, email });
    return response;
  } catch (error) {
    throw error;
  }
};

export const refreshTokenService = async (data) => {
  try {
    const { userId, email } = data;
    const accessToken = await generateToken({ userId, email }, "5h");
    return {
      accessToken,
    };
  } catch (error) {
    throw error;
  }
};
