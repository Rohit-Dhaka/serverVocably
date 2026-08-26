import rateLimit from "express-rate-limit";

/*
|--------------------------------------------------------------------------
| General API Rate Limit
|--------------------------------------------------------------------------
| Normal APIs ke liye
| Example: users, posts, vocabulary, profile, etc.
*/

export const generalRateLimit = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    limit: 100,

    standardHeaders: "draft-8",
    legacyHeaders: false,

    message: {
        success: false,
        message: "Too many requests. Please try again later.",
    },
});


/*
|--------------------------------------------------------------------------
| Register Rate Limit
|--------------------------------------------------------------------------
| Account creation ko abuse/spam se protect karta hai.
*/

export const registerRateLimit = rateLimit({
    windowMs: 60 * 60 * 1000, // 1 hour
    limit: 5,

    standardHeaders: "draft-8",
    legacyHeaders: false,

    message: {
        success: false,
        message: "Too many registration attempts. Please try again later.",
    },
});


/*
|--------------------------------------------------------------------------
| Login Rate Limit
|--------------------------------------------------------------------------
| Brute-force password attacks ko slow karta hai.
*/

export const loginRateLimit = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    limit: 10,

    standardHeaders: "draft-8",
    legacyHeaders: false,

    message: {
        success: false,
        message: "Too many login attempts. Please try again later.",
    },
});


/*
|--------------------------------------------------------------------------
| Forgot Password Rate Limit
|--------------------------------------------------------------------------
| Password reset endpoint ko abuse se protect karta hai.
*/

export const forgotPasswordRateLimit = rateLimit({
    windowMs: 60 * 60 * 1000, // 1 hour
    limit: 5,

    standardHeaders: "draft-8",
    legacyHeaders: false,

    message: {
        success: false,
        message: "Too many password reset requests. Please try again later.",
    },
});


/*
|--------------------------------------------------------------------------
| OTP Send Rate Limit
|--------------------------------------------------------------------------
| OTP ko baar-baar send karne se prevent karta hai.
*/

export const sendOtpRateLimit = rateLimit({
    windowMs: 10 * 60 * 1000, // 10 minutes
    limit: 3,

    standardHeaders: "draft-8",
    legacyHeaders: false,

    message: {
        success: false,
        message: "Too many OTP requests. Please try again later.",
    },
});


/*
|--------------------------------------------------------------------------
| OTP Verify Rate Limit
|--------------------------------------------------------------------------
| OTP guessing/brute-force ko prevent karta hai.
*/

export const verifyOtpRateLimit = rateLimit({
    windowMs: 10 * 60 * 1000, // 10 minutes
    limit: 10,

    standardHeaders: "draft-8",
    legacyHeaders: false,

    message: {
        success: false,
        message: "Too many OTP verification attempts. Please try again later.",
    },
});


/*
|--------------------------------------------------------------------------
| Password Change Rate Limit
|--------------------------------------------------------------------------
| Logged-in user ke password change endpoint ke liye.
*/

export const changePasswordRateLimit = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    limit: 5,

    standardHeaders: "draft-8",
    legacyHeaders: false,

    message: {
        success: false,
        message: "Too many password change attempts. Please try again later.",
    },
});


/*
|--------------------------------------------------------------------------
| Refresh Token Rate Limit
|--------------------------------------------------------------------------
| Refresh endpoint par excessive requests ko control karta hai.
*/

export const refreshTokenRateLimit = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    limit: 30,

    standardHeaders: "draft-8",
    legacyHeaders: false,

    message: {
        success: false,
        message: "Too many token refresh requests. Please try again later.",
    },
});


/*
|--------------------------------------------------------------------------
| Email Verification Rate Limit
|--------------------------------------------------------------------------
*/


export const emailVerificationRateLimit = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    limit: 5,

    standardHeaders: "draft-8",
    legacyHeaders: false,

    message: {
        success: false,
        message: "Too many verification attempts. Please try again later.",
    },
});