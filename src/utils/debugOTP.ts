// Debug OTP storage for development
// Store for recent OTPs - max 50 entries
const recentOTPs: Array<{
  phone: string;
  otp: string;
  timestamp: Date;
}> = [];
const MAX_ENTRIES = 50;

// Simple in-memory storage for debugging OTPs
export const storeDebugOTP = (phone: string, otp: string) => {
  const timestamp = new Date();
  const entry: {
    phone: string;
    otp: string;
    timestamp: Date;
  } = { phone, otp, timestamp };
  

  recentOTPs.unshift(entry);
  if (recentOTPs.length > MAX_ENTRIES) {
    recentOTPs.pop();
  }
};

// Get all debug OTPs
export const getDebugOTPs = () => {
  return recentOTPs;
};
