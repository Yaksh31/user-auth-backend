import jwt from "jsonwebtoken";
import TokenExpiredError from "jsonwebtoken";

const catchError = (err) => {
  if (err instanceof TokenExpiredError) {
    return {
      success: false,
      message: "Unauthorized! Access Token has expired",
    };
  }
  return {
    success: false,
    message: "Unauthorized! Invalid Token",
  };
};

export const authenticateToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  let token = authHeader ? authHeader.split(" ")[1] : req.cookies?.accessToken;

  if (req?.path === "/refresh-token") {
    token = req.cookies?.refreshToken;
  }

  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Invalid Token",
    });
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.status(403).json(catchError(err));
    }

    const { iat, exp, ...tokenData } = decoded;
    req.tokenData = tokenData;
    next();
  });
};
