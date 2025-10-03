import jwt from "jsonwebtoken";
import { User } from "@/models/User";
import { ApiError } from "./ApiError";

export async function getUserFromToken(req) {
  // Check cookies first
  const token =
    req.cookies.get("accessToken")?.value ||
    req.headers.get("authorization")?.replace("Bearer ", "");
  console.log("Token from cookies:", token);

  if (!token) {
    throw new ApiError("Unauthorized request", 401);
  }

  try {
    const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);

    const user = await User.findById(decoded.id).select("-password -refreshToken");
    if (!user) { throw new ApiError("User not found", 404); }


    return user;
  } catch (err) {
    throw new ApiError("Invalid or expired token", 403);
  }
}
