"use server";

import { connectToDatabase } from "@/lib/db";
import User from "@/models/User";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import nodemailer from "nodemailer";
import crypto from "crypto";

const JWT_SECRET = process.env.JWT_SECRET || "supersecretkey_change_in_prod";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: process.env.SMTP_PORT === '465',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});

function generateOTP() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

async function sendEmail(to: string, subject: string, html: string) {
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
    console.warn("SMTP credentials not provided. Email not actually sent. Content:", html);
    return;
  }
  try {
    await transporter.sendMail({
      from: `"UrbanFix AI" <${process.env.SMTP_USER}>`,
      to,
      subject,
      html
    });
  } catch (error) {
    console.error("Email send failed:", error);
    throw new Error("Failed to send email. Check SMTP configuration.");
  }
}

export async function registerUser(data: any) {
  try {
    await connectToDatabase();
    const existingUser = await User.findOne({ email: data.email });
    if (existingUser) {
      if (existingUser.isVerified) return { success: false, error: "Email already in use." };
      // If not verified, we can just resend OTP
      return resendOTP(data.email);
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);
    const otp = generateOTP();
    const hashedOtp = await bcrypt.hash(otp, 10);

    await User.create({
      name: data.name,
      email: data.email,
      password: hashedPassword,
      otp: hashedOtp,
      otpExpiry: new Date(Date.now() + 5 * 60 * 1000), // 5 minutes
      isVerified: false
    });

    const emailHtml = `
      <div style="font-family: sans-serif; padding: 20px;">
        <h2 style="color: #14b8a6;">Welcome to UrbanFix AI!</h2>
        <p>Your verification code is: <b style="font-size: 24px;">${otp}</b></p>
        <p>This code will expire in 5 minutes.</p>
      </div>
    `;
    await sendEmail(data.email, "Verify your UrbanFix AI account", emailHtml);

    return { success: true, message: "Registration successful. Please check your email for the OTP." };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function verifyOTP(email: string, otp: string) {
  try {
    await connectToDatabase();
    const user = await User.findOne({ email });
    if (!user) return { success: false, error: "User not found." };
    if (user.isVerified) return { success: false, error: "Already verified." };
    
    if (!user.otp || !user.otpExpiry) return { success: false, error: "No OTP requested." };
    if (new Date() > user.otpExpiry) return { success: false, error: "OTP expired." };

    const isMatch = await bcrypt.compare(otp, user.otp);
    if (!isMatch) return { success: false, error: "Invalid OTP." };

    user.isVerified = true;
    user.otp = undefined;
    user.otpExpiry = undefined;
    await user.save();

    return { success: true, message: "Email verified successfully! You can now log in." };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function resendOTP(email: string) {
  try {
    await connectToDatabase();
    const user = await User.findOne({ email });
    if (!user) return { success: false, error: "User not found." };
    if (user.isVerified) return { success: false, error: "Already verified." };

    const otp = generateOTP();
    const hashedOtp = await bcrypt.hash(otp, 10);
    user.otp = hashedOtp;
    user.otpExpiry = new Date(Date.now() + 5 * 60 * 1000);
    await user.save();

    const emailHtml = `
      <div style="font-family: sans-serif; padding: 20px;">
        <h2 style="color: #14b8a6;">UrbanFix AI - New Verification Code</h2>
        <p>Your new verification code is: <b style="font-size: 24px;">${otp}</b></p>
        <p>This code will expire in 5 minutes.</p>
      </div>
    `;
    await sendEmail(email, "New Verification Code", emailHtml);

    return { success: true, message: "A new OTP has been sent to your email." };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function loginUser(data: any) {
  try {
    await connectToDatabase();
    const user = await User.findOne({ email: data.email });
    if (!user) return { success: false, error: "Invalid credentials." };

    const isMatch = await bcrypt.compare(data.password, user.password);
    if (!isMatch) return { success: false, error: "Invalid credentials." };

    if (!user.isVerified) {
      return { success: false, error: "Please verify your email first.", unverified: true };
    }

    const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
    const cookieStore = await cookies();
    cookieStore.set('token', token, { httpOnly: true, secure: process.env.NODE_ENV === 'production', maxAge: 604800 });

    return { success: true, user: { id: user._id.toString(), name: user.name, role: user.role } };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function forgotPassword(email: string) {
  try {
    await connectToDatabase();
    const user = await User.findOne({ email });
    if (!user) return { success: false, error: "User not found." };

    const resetToken = crypto.randomBytes(32).toString('hex');
    const hashedToken = await bcrypt.hash(resetToken, 10);

    user.resetPasswordToken = hashedToken;
    user.resetPasswordExpiry = new Date(Date.now() + 15 * 60 * 1000); // 15 mins
    await user.save();

    const resetUrl = `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/auth/reset-password?token=${resetToken}&email=${email}`;
    const emailHtml = `
      <div style="font-family: sans-serif; padding: 20px;">
        <h2 style="color: #14b8a6;">UrbanFix AI - Password Reset</h2>
        <p>You requested a password reset. Click the link below to reset it:</p>
        <a href="${resetUrl}" style="display: inline-block; padding: 10px 20px; background-color: #14b8a6; color: white; text-decoration: none; border-radius: 5px;">Reset Password</a>
        <p>This link will expire in 15 minutes.</p>
      </div>
    `;
    await sendEmail(email, "Password Reset Request", emailHtml);

    return { success: true, message: "Password reset link sent to your email." };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function resetPassword(data: any) {
  try {
    await connectToDatabase();
    const { email, token, newPassword } = data;
    const user = await User.findOne({ email });
    if (!user || !user.resetPasswordToken || !user.resetPasswordExpiry) return { success: false, error: "Invalid request." };

    if (new Date() > user.resetPasswordExpiry) return { success: false, error: "Reset link expired." };

    const isValidToken = await bcrypt.compare(token, user.resetPasswordToken);
    if (!isValidToken) return { success: false, error: "Invalid token." };

    user.password = await bcrypt.hash(newPassword, 10);
    user.resetPasswordToken = undefined;
    user.resetPasswordExpiry = undefined;
    await user.save();

    const emailHtml = `
      <div style="font-family: sans-serif; padding: 20px;">
        <h2 style="color: #14b8a6;">UrbanFix AI</h2>
        <p>Your password has been successfully changed.</p>
      </div>
    `;
    await sendEmail(email, "Password Changed Successfully", emailHtml);

    return { success: true, message: "Password reset successfully. You can now log in." };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function logoutUser() {
  const cookieStore = await cookies();
  cookieStore.delete('token');
  return { success: true };
}
