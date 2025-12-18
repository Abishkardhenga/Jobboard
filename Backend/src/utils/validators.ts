import { ApiError } from './ApiError';

export class Validators {
  static validateEmail(email: string): boolean {
    const emailRegex = /^\S+@\S+\.\S+$/;
    return emailRegex.test(email);
  }

  static validatePhone(phone: string): boolean {
    const phoneRegex = /^[0-9]{10}$/;
    return phoneRegex.test(phone);
  }

  static validatePassword(password: string): void {
    if (password.length < 6) {
      throw ApiError.badRequest('Password must be at least 6 characters long');
    }
  }

  static validateObjectId(id: string): boolean {
    return /^[0-9a-fA-F]{24}$/.test(id);
  }

  static validateRequired(fields: Record<string, any>, requiredFields: string[]): void {
    const missing = requiredFields.filter(field => !fields[field]);
    if (missing.length > 0) {
      throw ApiError.badRequest(`Missing required fields: ${missing.join(', ')}`);
    }
  }

  static sanitizeInput(input: string): string {
    return input.trim().replace(/[<>]/g, '');
  }
}
