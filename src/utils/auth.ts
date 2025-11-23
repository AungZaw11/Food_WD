// Simulated bcrypt-style password hashing for demo purposes
export const hashPassword = (password: string): string => {
  // In production, use bcrypt. This is a simple hash for demo.
  return btoa(password + 'salt_key_foodfusion');
};
export const verifyPassword = (password: string, hash: string): boolean => {
  return hashPassword(password) === hash;
};
export const isUserLockedOut = (lockoutTime: number | null): boolean => {
  if (!lockoutTime) return false;
  const now = Date.now();
  const lockoutDuration = 3 * 60 * 1000; // 3 minutes
  return now < lockoutTime + lockoutDuration;
};
export const getRemainingLockoutTime = (lockoutTime: number | null): number => {
  if (!lockoutTime) return 0;
  const now = Date.now();
  const lockoutDuration = 3 * 60 * 1000;
  const remaining = (lockoutTime + lockoutDuration - now) / 1000;
  return Math.max(0, Math.ceil(remaining));
};