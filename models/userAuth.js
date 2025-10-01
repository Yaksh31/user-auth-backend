import mongoose, { mongo } from "mongoose";

const userAuthSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
      trim: true,
    },
    lastName: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      match: [
        /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
        "Invalid email format",
      ],
    },
    password: {
      type: String,
    },
    contactNo: {
      type: String,
      required: true,
      match: [/^\+?[0-9\s]{10,15}$/, "Invalid contact number"],
    },
    // countryCode: {
    //   type: String,
    //   required: true,
    // },
  },
  { timestamps: true }
);

export const userAuth = mongoose.model("userAuth", userAuthSchema);
