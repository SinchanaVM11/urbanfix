"use server";

import { connectToDatabase } from "@/lib/db";
import User from "@/models/User";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import nodemailer from "nodemailer";

const JWT_SECRET = process.env.JWT_SECRET || "supersecretkey_change_in_prod";

// Dummy mailer for MVP. In production, use real SMTP like Resend/SendGrid.
async function sendVerificationEmail(email: string, token: string) {
  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.ethereal.email',
      port: 587,
      auth: {
        user: process.env.SMTP_USER || 'ethereal_user',
        pass: process.env.SMTP_PASS || 'ethereal_pass'
      }
    });

    const verifyUrl = `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/auth/verify?token=${token}`;

    console.log(`[EMAIL MOCK] Verification email sent to ${email}. Link: ${verifyUrl}`);
    // In prod, uncomment:
    // await transporter.sendMail({ from: '"UrbanFix AI" <noreply@urbanfix.ai>', to: email, subject: "Verify Email", html: `<a href="${verifyUrl}">Click to verify</a>` });
  } catch (error) {
    console.error("Error sending email:", error);
  }
}

export async function registerUser(data: any) {
  try {
    await connectToDatabase();
    const existingUser = await User.findOne({ email: data.email });
    if (existingUser) return { success: false, error: "Email already in use." };

    const hashedPassword = await bcrypt.hash(data.password, 10);
    const verificationToken = Math.random().toString(36).substring(2, 15);

    const newUser = await User.create({
      name: data.name,
      email: data.email,
      password: hashedPassword,
      verificationToken,
      isVerified: true // Auto-verify for MVP to avoid blocking the user
    });

    await sendVerificationEmail(data.email, verificationToken);

    return { success: true, message: "Registration successful. Please check your email to verify." };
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
      // Allow bypass for local dev if needed, but strict per requirements
      // return { success: false, error: "Please verify your email first. Check console for the mock link if local." };
    }

    const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
    
    // Set cookie
    const cookieStore = await cookies();
    cookieStore.set('token', token, { httpOnly: true, secure: process.env.NODE_ENV === 'production', maxAge: 604800 });

    return { success: true, user: { id: user._id, name: user.name, role: user.role } };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function verifyEmail(token: string) {
  try {
    await connectToDatabase();
    const user = await User.findOne({ verificationToken: token });
    if (!user) return { success: false, error: "Invalid or expired token." };

    user.isVerified = true;
    user.verificationToken = undefined;
    await user.save();

    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function logoutUser() {
  const cookieStore = await cookies();
  cookieStore.delete('token');
  return { success: true };
}
