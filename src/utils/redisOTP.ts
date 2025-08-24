// Redis OTP storage functions
// Note: This is a simplified implementation without actual Redis
// In production, you would use a Redis client like 'redis' or 'ioredis'

const otpStore = new Map<string, { otp: string; expiresAt: number }>();
const debugOtpStore = new Map<string, string>();


export const storeOTP = async (phone: string, otp: string): Promise<void> => {
  const expiresAt = Date.now() + 5 * 60 * 1000; // 5 minutes expiry
  otpStore.set(phone, { otp, expiresAt });
  
  // Clean up expired OTPs
  setTimeout(() => {
    const stored = otpStore.get(phone);
    if (stored && stored.expiresAt < Date.now()) {
      otpStore.delete(phone);
    }
  }, 5 * 60 * 1000);
};


export const getOTP = async (phone: string): Promise<string | null> => {
  const stored = otpStore.get(phone);
  if (!stored) return null;
  
  if (stored.expiresAt < Date.now()) {
    otpStore.delete(phone);
    return null;
  }
  
  return stored.otp;
};



export const clearOTP = async (phone: string): Promise<void> => {
  otpStore.delete(phone);
  debugOtpStore.delete(phone);
};
