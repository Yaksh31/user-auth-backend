import {
  signUpService,
  loginService,
  forgotPasswordService,
  resetPasswordService,
  refreshTokenService,
} from "./userAuthService.js";

export const signUpController = async (req, res) => {
  try {
    const response = await signUpService(req.body);
    return res.status(201).json({
      success: true,
      ...response,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
    });
  }
};

export const loginController = async (req, res) => {
  try {
    const response = await loginService(req.body);
    const { accessToken, refreshToken, ...userData } = response;
    return res
      .status(200)
      .cookie("accessToken", accessToken, {
        httpOnly: true,
        secure: false,
        maxAge: 5 * 60 * 60 * 1000, // 5 hours
        sameSite: "lax",
      })
      .cookie("refreshToken", refreshToken, {
        httpOnly: true,
        secure: false,
        maxAge: 48 * 60 * 60 * 1000, // 48 hours
        sameSite: "lax",
      })
      .json({
        success: true,
        ...userData,
      });
  } catch (error) {
    res.status(error?.code || 500).json({
      success: false,
      message: error?.message || "Internal Server Error",
    });
  }
};

export const forgotPasswordController = async (req, res) => {
  try {
    const response = await forgotPasswordService(req.body);
    return res.status(200).json({
      success: true,
      ...response,
    });
  } catch (error) {
    res.status(error?.code || 500).json({
      success: false,
      message: error?.message || "Internal Server Error",
    });
  }
};

export const resetPasswordController = async (req, res) => {
  try {
    const response = await resetPasswordService({
      ...req?.tokenData,
      ...req?.body,
    });
    return res.status(200).json({
      success: true,
      ...response,
    });
  } catch (error) {
    res.status(error?.code || 500).json({
      success: false,
      message: error?.message || "Internal Server Error",
    });
  }
};

export const refreshTokenController = async (req, res) => {
  try {
    const response = await refreshTokenService(req?.tokenData);
    return res
      .status(200)
      .cookie("accessToken", response?.accessToken, {
        httpOnly: true,
        secure: false,
        maxAge: 5 * 60 * 60 * 1000, // 5 hours
        sameSite: "lax",
      })
      .json({
        success: true,
        message: "Refresh token Done",
      });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};
