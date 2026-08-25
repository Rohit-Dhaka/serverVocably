import { Router } from "express";

import * as authController from "../controllers/auth.Controllers.js";

const authRoute = Router();


// Auth
authRoute.post("/register", authController.register);
authRoute.post("/verify-email", authController.verifyEmail);
authRoute.post("/login", authController.login);
authRoute.post("/refresh-token", authController.refreshToken);
authRoute.post("/logout", authController.logout);
authRoute.post("/logout-all", authController.logoutAll);


// Forgot Password
authRoute.post(
  "/forgot-password/send-otp",
  authController.forgotPasswordSendOtp
);

authRoute.post(
  "/forgot-password/verify-otp",
  authController.forgotPasswordVerifyOtp
);

authRoute.post(
  "/forgot-password/reset-password",
  authController.resetPassword
);


// User
authRoute.get("/user", authController.getUser);
authRoute.patch("/user", authController.updateUser);


// Avatar
authRoute.patch("/user/avatar", authController.updateAvatar);
authRoute.delete("/user/avatar", authController.deleteAvatar);


// Banner
authRoute.patch("/user/banner", authController.updateBanner);
authRoute.delete("/user/banner", authController.deleteBanner);


// Password & Account
authRoute.patch("/change-password", authController.changePassword);
authRoute.delete("/account", authController.deleteAccount);


export default authRoute;