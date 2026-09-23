import "dotenv/config";
import crypto from 'crypto';

// Use a secure secret key from your environment variables (must be 32 bytes for aes-256-cbc)
// You can generate one using crypto.randomBytes(32).toString('hex')
const ENCRYPTION_KEY = process.env.ENCRYPTION_KEY || crypto.randomBytes(32).toString('hex');
const IV_LENGTH = 16; // For AES, this is always 16 bytes

/**
 * Encrypts a plain text string.
 * @param text The text you want to encrypt
 * @returns The encrypted string including the initialization vector (IV)
 */
export function encrypt(text: string): string {
  const iv = crypto.randomBytes(IV_LENGTH);
  const key = Buffer.from(ENCRYPTION_KEY.padEnd(32, '0').slice(0, 32)); // Ensure 32 bytes key length
  
  const cipher = crypto.createCipheriv('aes-256-cbc', key, iv);
  let encrypted = cipher.update(text, 'utf8', 'hex');
  encrypted += cipher.final('hex');

  // Combine IV and encrypted data so it can be decrypted later
  return `${iv.toString('hex')}:${encrypted}`;
}

/**
 * Decrypts an encrypted text string.
 * @param text The encrypted string containing the IV and data
 * @returns The original plain text string
 */
export function decrypt(text: string): string {
  const [ivHex, encryptedHex] = text.split(':');
  
  if (!ivHex || !encryptedHex) {
    throw new Error('Invalid encrypted text format.');
  }

  const iv = Buffer.from(ivHex, 'hex');
  const key = Buffer.from(ENCRYPTION_KEY.padEnd(32, '0').slice(0, 32));

  const decipher = crypto.createDecipheriv('aes-256-cbc', key, iv);
  let decrypted = decipher.update(encryptedHex, 'hex', 'utf8');
  decrypted += decipher.final('utf8');

  return decrypted;
}