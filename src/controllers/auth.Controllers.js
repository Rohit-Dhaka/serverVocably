import userModel from "../models/user.model.js";
import bcrypt from 'bcrypt'
import { getEmailVerificationOtpHtml, getOtp } from "../utils/otp.js";
import sendEmail from "../services/email.services.js";
import otpModel from "../models/otp.model.js";
import crypto from 'crypto';
import jwt from 'jsonwebtoken'
import config from '../config/config.js'
import sessionModel from "../models/session.model.js";

export async function register(req, res) {
  try {
    const {name,email ,password}  = req.body;
    if(!name || !email || !password){
        return res.status(400).json({message:"all filed are required"})
    }
    const isExists = await userModel.findOne({email})
    if(isExists){
        return res.status(400).json({message:"User already exists"})
    }
    const hashPassword = await bcrypt.hash(password, 10)
    const otp = await getOtp();  
    const otpHash =  crypto.createHash('sha256').update(otp).digest('hex')
    const user = await userModel.create({name,email,password:hashPassword})
    await otpModel.create({user:user.id , email, otpHash , type:'email-verify' })
    const html = await getEmailVerificationOtpHtml(name , otp)    
    await sendEmail({to:email,subject:"Your Email Verification",text:`Your OTP is ${otp}`,html})
    
    return res.status(201).json({ message: "User registered successfully" , user:{
        id:user._id,
        name:user.name,
        email:user.email,
        verifed:user.verifed
    }});
  } catch (error) {
    console.log(error);
    return res.status(500).json({ error: "Internal server error" });
  }
}

export async function verifyEmail(req, res) {
  try {
    const {email, otp} = req.body;
    if(!email || !otp){
        return res.status(400).json({message:"All filed are required"})
    }

        const user = await userModel.findOne({email})
    if(!user){
        return res.status(400).json({message:"user not find"})
    }

    if(user.verifed){
        return res.status(200).json({message:"email is already verifed"})
    }

    const otpHash =  crypto.createHash('sha256').update(otp).digest('hex')
    const otpRecord  = await otpModel.findOne({email,otpHash , type:'email-verify'})
    if(!otpRecord){
        return res.status(400).json({message:"Invalid or expired OTP"})
    }

    user.verifed = true
    await user.save();    
    await otpModel.deleteOne({_id:otpRecord._id})
    return res.status(200).json({ message: "Email verified successfully" });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      error: "Internal server error",
    });
  }
}


export async function login(req, res) {
  try {
    const {email,password} = req.body;
    if(!email || !password){
        return res.status(400).json({message:"all filed are required"})
    }
    const user = await userModel.findOne({email})
    if(!user){
        return res.status(400).json({message:"Invalid email or password"})
    }
    if(!user.verifed){
        return res.status(400).json({message:"user not verifed"})
    }
    const isPassword = await bcrypt.compare(password, user.password)
    if(!isPassword){
        return res.status(400).json({message:'Invalid email or password'})
    }
    const accessToken = jwt.sign(
        {user:user.id},
        config.SECRET_KEY,
        {  expiresIn:'15m'  }
    )
    const refreshToken = jwt.sign(
        {user:user.id},
        config.SECRET_KEY,
        {  expiresIn:'7d'  }
    )
    const refreshTokenHash = crypto.createHash('sha256').update(refreshToken).digest('hex')
    await sessionModel.create({
        user:user.id,
        refreshTokenHash,
        ip:req.ip,
        userAgent:req.header('user-agent')
    })
    res.cookie('refreshToken',refreshToken,{
        httpOnly:true,
        sameSite:true,
        secure:true,
        maxAge: 7 * 24 * 60 * 60 * 1000
    })
    return res.status(200).json({
      message: "User logged in successfully",
      user:{
        name:user.name,
        email:user.email,                
      },
      accessToken
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      error: "Internal server error",
    });
  }
}

export async function refreshToken(req, res) {
  try {
    return res.status(200).json({
      message: "Token refreshed successfully",
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      error: "Internal server error",
    });
  }
}

export async function logout(req, res) {
  try {
    return res.status(200).json({
      message: "User logged out successfully",
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      error: "Internal server error",
    });
  }
}

export async function logoutAll(req, res) {
  try {
    return res.status(200).json({
      message: "Logged out from all devices successfully",
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      error: "Internal server error",
    });
  }
}

export async function forgotPasswordSendOtp(req, res) {
  try {
    return res.status(200).json({
      message: "Password reset OTP sent successfully",
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      error: "Internal server error",
    });
  }
}

export async function forgotPasswordVerifyOtp(req, res) {
  try {
    return res.status(200).json({
      message: "Password reset OTP verified successfully",
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      error: "Internal server error",
    });
  }
}

export async function resetPassword(req, res) {
  try {
    return res.status(200).json({
      message: "Password reset successfully",
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      error: "Internal server error",
    });
  }
}

export async function getUser(req, res) {
  try {
    return res.status(200).json({
      message: "User fetched successfully",
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      error: "Internal server error",
    });
  }
}

export async function updateUser(req, res) {
  try {
    return res.status(200).json({
      message: "User updated successfully",
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      error: "Internal server error",
    });
  }
}

export async function updateAvatar(req, res) {
  try {
    return res.status(200).json({
      message: "Avatar updated successfully",
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      error: "Internal server error",
    });
  }
}

export async function deleteAvatar(req, res) {
  try {
    return res.status(200).json({
      message: "Avatar deleted successfully",
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      error: "Internal server error",
    });
  }
}

export async function updateBanner(req, res) {
  try {
    return res.status(200).json({
      message: "Banner updated successfully",
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      error: "Internal server error",
    });
  }
}

export async function deleteBanner(req, res) {
  try {
    return res.status(200).json({
      message: "Banner deleted successfully",
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      error: "Internal server error",
    });
  }
}

export async function changePassword(req, res) {
  try {
    return res.status(200).json({
      message: "Password changed successfully",
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      error: "Internal server error",
    });
  }
}

export async function deleteAccount(req, res) {
  try {
    return res.status(200).json({
      message: "Account deleted successfully",
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      error: "Internal server error",
    });
  }
}
