import { check } from "express-validator";
import { isValidPhoneNumber } from "libphonenumber-js";
import { checkEmailExist } from "./userAuthRepo.js";

export const signUpDataValidation = [
  check("firstName")
    .notEmpty()
    .trim()
    .withMessage("Please provide user first name"),

  check("lastName")
    .notEmpty()
    .trim()
    .withMessage("Please provide user last name"),

  check("email")
    .notEmpty()
    .withMessage("Please provide user email")
    .isEmail()
    .withMessage("Please provide a valid email")
    .matches(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/)
    .withMessage("Invalid email format")
    .custom(async (val) => {
      const userId = "";
      const isEmailExist = await checkEmailExist(val, userId);
      if (isEmailExist) {
        throw new Error("Email Address already exists");
      }
      return true;
    }),

  check("contactNo")
    .notEmpty()
    .withMessage("Please provide user contact number")
    .custom((val) => {
      if (!isValidPhoneNumber(val)) {
        throw new Error("Invalid contact number");
      }
      return true;
    }),
];

export const loginDataValidation = [
  check("userName")
    .notEmpty()
    .withMessage("Please provide user email")
    .isEmail()
    .withMessage("Please provide a valid email"),

  check("password").notEmpty().withMessage("Please provide user password"),
];

export const resetPasswordDataValidation = [
  check("password").notEmpty().withMessage("Password is required"),

  check("confirmPassword")
    .notEmpty()
    .withMessage("Confirm Password is required")
    .custom((value, { req }) => {
      if (value !== req.body.password) {
        throw new Error("Password do not match");
      }
      return true;
    }),
];
