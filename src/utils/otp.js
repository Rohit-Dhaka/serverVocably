export function getOtp(){
  return  Math.floor(100000 + Math.random() * 900000).toString()
}
export function getEmailVerificationOtpHtml(name,otp){
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Verify Your Email</title>
</head>

<body style="margin:0; padding:0; background-color:#f4f4f5; font-family:Arial, Helvetica, sans-serif;">

  <div style="max-width:600px; margin:40px auto; background:#ffffff; border-radius:12px; overflow:hidden; box-shadow:0 4px 20px rgba(0,0,0,0.08);">

    <!-- Header -->
    <div style="background:#7c3aed; padding:30px; text-align:center;">
      <h1 style="margin:0; color:#ffffff; font-size:28px;">
        Verify Your Email
      </h1>
    </div>

    <!-- Content -->
    <div style="padding:40px 30px;">

      <h2 style="margin-top:0; color:#18181b; font-size:22px;">
        Hello ${name || "there"} 👋
      </h2>

      <p style="color:#52525b; font-size:16px; line-height:1.6;">
        Thank you for creating an account with us.
        Please use the verification code below to verify your email address.
      </p>

      <!-- OTP -->
      <div style="text-align:center; margin:30px 0;">
        <div style="
          display:inline-block;
          padding:16px 28px;
          background:#f4f4f5;
          border:1px solid #e4e4e7;
          border-radius:10px;
          letter-spacing:8px;
          font-size:32px;
          font-weight:bold;
          color:#7c3aed;
        ">
          ${otp}
        </div>
      </div>

      <p style="text-align:center; color:#71717a; font-size:14px;">
        This OTP is valid for <strong>10 minutes</strong>.
      </p>

      <p style="color:#52525b; font-size:15px; line-height:1.6;">
        If you did not create this account, you can safely ignore this email.
      </p>

      <hr style="border:none; border-top:1px solid #e4e4e7; margin:30px 0;" />

      <p style="margin:0; color:#a1a1aa; font-size:13px; text-align:center;">
        This is an automated email. Please do not reply to this message.
      </p>

    </div>

    <!-- Footer -->
    <div style="background:#fafafa; padding:20px; text-align:center;">
      <p style="margin:0; color:#71717a; font-size:13px;">
        © ${new Date().getFullYear()} Your Company. All rights reserved.
      </p>
    </div>

  </div>

</body>
</html>`
}
export function getForgotPasswordOtpHtml(name, otp) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Password Reset OTP</title>
</head>

<body style="margin:0; padding:0; background-color:#f4f4f5; font-family:Arial, Helvetica, sans-serif;">

  <div style="max-width:600px; margin:40px auto; background:#ffffff; border-radius:12px; overflow:hidden; box-shadow:0 4px 20px rgba(0,0,0,0.08);">

    <!-- Header -->
    <div style="background:#7c3aed; padding:30px; text-align:center;">
      <h1 style="margin:0; color:#ffffff; font-size:28px;">
        Reset Your Password
      </h1>
    </div>

    <!-- Content -->
    <div style="padding:40px 30px;">

      <h2 style="margin-top:0; color:#18181b; font-size:22px;">
        Hello ${name || "there"} 👋
      </h2>

      <p style="color:#52525b; font-size:16px; line-height:1.6;">
        We received a request to reset your password.
        Use the verification code below to continue resetting your password.
      </p>

      <!-- OTP -->
      <div style="text-align:center; margin:30px 0;">
        <div style="
          display:inline-block;
          padding:16px 28px;
          background:#f4f4f5;
          border:1px solid #e4e4e7;
          border-radius:10px;
          letter-spacing:8px;
          font-size:32px;
          font-weight:bold;
          color:#7c3aed;
        ">
          ${otp}
        </div>
      </div>

      <p style="text-align:center; color:#71717a; font-size:14px;">
        This OTP is valid for <strong>10 minutes</strong>.
      </p>

      <p style="color:#52525b; font-size:15px; line-height:1.6;">
        If you did not request a password reset, please ignore this email.
        Your password will remain unchanged.
      </p>

      <hr style="border:none; border-top:1px solid #e4e4e7; margin:30px 0;" />

      <p style="margin:0; color:#a1a1aa; font-size:13px; text-align:center;">
        For your security, never share this OTP with anyone.
      </p>

    </div>

    <!-- Footer -->
    <div style="background:#fafafa; padding:20px; text-align:center;">
      <p style="margin:0; color:#71717a; font-size:13px;">
        © ${new Date().getFullYear()} Your Company. All rights reserved.
      </p>
    </div>

  </div>

</body>
</html>`;
}