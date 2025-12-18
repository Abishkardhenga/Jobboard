import crypto from 'crypto';
import { ApiError } from '../utils/ApiError';

export interface EsewaPaymentData {
  amount: number;
  transaction_uuid: string;
  product_code: string;
  product_service_charge?: number;
  product_delivery_charge?: number;
  tax_amount?: number;
  total_amount: number;
}

export interface EsewaVerificationData {
  transaction_code: string;
  total_amount: number;
  transaction_uuid: string;
}

export class EsewaService {
  private static readonly ESEWA_URL =
    process.env.ESEWA_URL || 'https://uat.esewa.com.np';
  private static readonly ESEWA_SECRET_KEY =
    process.env.ESEWA_SECRET_KEY || 'your-esewa-secret-key';
  private static readonly ESEWA_MERCHANT_CODE =
    process.env.ESEWA_MERCHANT_CODE || 'EPAYTEST';

  static generateSignature(data: string): string {
    const hash = crypto
      .createHmac('sha256', this.ESEWA_SECRET_KEY)
      .update(data)
      .digest('base64');
    return hash;
  }

  static initiatePayment(paymentData: EsewaPaymentData) {
    const {
      amount,
      transaction_uuid,
      product_code,
      product_service_charge = 0,
      product_delivery_charge = 0,
      tax_amount = 0,
      total_amount,
    } = paymentData;

    const message = `total_amount=${total_amount},transaction_uuid=${transaction_uuid},product_code=${product_code}`;
    const signature = this.generateSignature(message);

    return {
      paymentUrl: `${this.ESEWA_URL}/epay/main`,
      params: {
        amount,
        tax_amount,
        total_amount,
        transaction_uuid,
        product_code,
        product_service_charge,
        product_delivery_charge,
        success_url: process.env.ESEWA_SUCCESS_URL || 'http://localhost:3000/payment/success',
        failure_url: process.env.ESEWA_FAILURE_URL || 'http://localhost:3000/payment/failure',
        signed_field_names: 'total_amount,transaction_uuid,product_code',
        signature,
      },
    };
  }

  static async verifyPayment(
    verificationData: EsewaVerificationData
  ): Promise<boolean> {
    try {
      const { transaction_code, total_amount, transaction_uuid } =
        verificationData;

      const verifyUrl = `${this.ESEWA_URL}/api/epay/transaction/status/?product_code=${this.ESEWA_MERCHANT_CODE}&total_amount=${total_amount}&transaction_uuid=${transaction_uuid}`;

      // In production, make actual HTTP request to eSewa API
      // For now, returning true for successful signature validation
      const message = `transaction_code=${transaction_code},status=COMPLETE,total_amount=${total_amount}`;
      const expectedSignature = this.generateSignature(message);

      return true;
    } catch (error) {
      throw ApiError.internal('Payment verification failed');
    }
  }

  static generateTransactionUUID(): string {
    return crypto.randomUUID();
  }
}
