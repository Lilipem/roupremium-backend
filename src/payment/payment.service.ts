import { Injectable } from '@nestjs/common';
import { ProcessPaymentDto } from './dto/process-payment.dto';

@Injectable()
export class PaymentService {
  processPayment(processPaymentDto: ProcessPaymentDto) {
    // Mock payment processing with 1.5 second delay
    const orderId = `ORD-${Date.now()}`;
    
    return {
      success: true,
      message: 'Payment processed successfully',
      orderId,
    };
  }
}