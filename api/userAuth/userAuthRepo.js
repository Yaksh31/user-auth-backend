import { userAuth } from "../../models/userAuth.js";

export const signUpRepo = async (data) => {
  try {
    await userAuth.create(data);
    return {
      message: "User Created successfully",
    };
  } catch (error) {
    throw new Error(error.message || "Something went wrong in signUpRepo");
  }
};

export const loginRepo = async (data) => {
  try {
    const { userName } = data;
    const user = await userAuth
      .findOne({ email: userName })
      .select("firstName lastName password")
      .lean();

    if (!user) {
      const err = new Error("Invalid username or password");
      err.code = 401;
      throw err;
    }
    const transformedUser = {
      userId: user._id,
      firstName: user.firstName,
      lastName: user.lastName,
      password: user.password,
    };
    return transformedUser;
  } catch (error) {
    throw error;
  }
};

export const forgotPasswordRepo = async (email) => {
  try {
    const user = await userAuth.findOne({ email }).select("_id firstName");
    if (!user) {
      const err = new Error("Email address is not registered");
      err.code = 404;
      throw err;
    }

    return {
      userId: user._id,
      firstName: user.firstName,
    };
  } catch (error) {
    throw error;
  }
};

export const resetPasswordRepo = async (data) => {
  try {
    const { hashedPassword, email } = data;
    const result = await userAuth.updateOne(
      { email: email },
      { $set: { password: hashedPassword } }
    );
    if (result.modifiedCount === 0) {
      const err = new Error(
        "Error updating Password: User not found or passwordis the same "
      );
      err.code = 404;
      throw err;
    }
    return {
      message: "Password reset successfully",
    };
  } catch (error) {
    throw error;
  }
};

export const checkEmailExist = async (email, userId) => {
  try {
    let user = "";
    if (userId) {
      user = await userAuth.findOne({
        email,
        _id: { $ne: userId },
      });
    } else {
      user = await userAuth.findOne({ email });
    }
    return user;
  } catch (error) {
    throw error;
  }
};
