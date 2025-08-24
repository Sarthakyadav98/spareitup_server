import express from "express";
import { initiateAuth } from "../controller/authController.js";

const router = express.Router();

// Route to initiate authentication (send OTP)
router.post("/initiate", initiateAuth);

export default router;