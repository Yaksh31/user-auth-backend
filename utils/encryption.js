import bcrypt from "bcrypt";

export const hashPassword = async (password) => {
  try {
    const saltRounds = Number(process.env.SALTROUNDS) || 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);
    return hashedPassword;
  } catch (error) {
    throw new Error("Error hashing password");
  }
};

export const comparePassword = async (plainPassword, hashedPassword) => {
  try {
    console.log("plainPassword,hashedPassword", plainPassword, hashedPassword);
    return await bcrypt.compare(plainPassword, hashedPassword);
  } catch (error) {
    throw new Error("Error comparing password");
  }
};
