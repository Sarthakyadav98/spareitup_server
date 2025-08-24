import express from "express";
import { getDebugOTPs } from "../utils/debugOTP.js";

const router = express.Router();

// Simple GET route to access debug OTPs
router.get("/", (req, res) => {
  res.json({
    success: true,
    data: getDebugOTPs()
  });
});

export default router; 