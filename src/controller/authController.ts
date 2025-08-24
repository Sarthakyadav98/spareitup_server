import jwt from "jsonwebtoken"; 
import type { Request, Response } from "express";
import prisma from "../config/prisma.js";
import { phoneSchema } from "../models/validationSchemas.js";
import { storeOTP } from "../utils/redisOTP.js";
import { storeDebugOTP } from "../utils/debugOTP.js";



// Generate a random 6-digit OTP
const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};


export const initiateAuth = async (req: Request, res: Response) => {
  try {
    const { error } = phoneSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ error: error.message });
    }

    const phone = req.body.phoneNumber;
    const otp = generateOTP();

    // Store OTP in Redis
    await storeOTP(phone, otp);

    // Check if a user exists for this phone
    const existingUser = await prisma.users.findFirst({
      where: { phone: phone },
    });

    // Log OTP during development (remove in production)
    console.log(`OTP for ${phone}: ${otp}`);

    // Store OTP for debugging
    try {
      storeDebugOTP(phone, otp);
    } catch (debugError) {
      console.error("Failed to store debug OTP:", debugError);
    }

    // Send OTP to user
    await sendOTP(phone, otp);

    res.status(200).json({ message: "OTP sent successfully" });
  } catch (error) {
    console.error("Error initiating auth:", error);
    res.status(500).json({ error: "Failed to initiate auth" });
  }
};
