"use server";

import { v2 as cloudinary } from 'cloudinary';

// Note: Ensure you set these in your .env.local
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function uploadImage(base64Image: string) {
  try {
    if (!process.env.CLOUDINARY_CLOUD_NAME) {
      console.warn("Cloudinary not configured. Returning dummy URL.");
      return { success: true, url: "https://via.placeholder.com/800x600?text=Mock+Upload" };
    }

    const uploadResponse = await cloudinary.uploader.upload(base64Image, {
      folder: 'urbanfix',
    });
    return { success: true, url: uploadResponse.secure_url };
  } catch (error: any) {
    console.error("Upload error:", error);
    return { success: false, error: error.message };
  }
}
