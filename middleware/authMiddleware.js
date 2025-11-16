import { jwtVerify } from "jose";
import { JWT_SECRET } from "../utils/getJWTSecret.js";
import User from "../models/User.js";

export const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      res.status(401);
      throw new Error("User is not authorized");
    }

    const token = authHeader.split(" ")[1];
    const { payload } = await jwtVerify(token, JWT_SECRET);

    const user = await User.findById(payload.userId).select("_id name email");

    if (!user) {
      res.status(401);
      throw new Error("User not found");
    }

    req.user = user;
    next();
  } catch (error) {
    // Handle JWT-specific errors
    if (error.code === "ERR_JWT_EXPIRED") {
      res.status(401);
      return next(new Error("Token has expired"));
    }

    if (error.code === "ERR_JWS_SIGNATURE_VERIFICATION_FAILED") {
      res.status(401);
      return next(new Error("Invalid token signature"));
    }

    // For other JWT errors from jose library
    if (error.code && error.code.startsWith("ERR_JWT")) {
      res.status(401);
      return next(new Error("Invalid token"));
    }

    // If status code not already set, set it to 401 for auth errors
    if (!res.statusCode || res.statusCode === 200) {
      res.status(401);
    }
    next(error);
  }
};
