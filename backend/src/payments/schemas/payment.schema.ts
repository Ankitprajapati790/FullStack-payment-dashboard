import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class Payment extends Document {
  @Prop({ required: true }) amount: number;
  @Prop({ required: true }) receiver: string;
  @Prop({ required: true }) status: 'success' | 'failed' | 'pending';
  @Prop({ required: true }) method: string;
}

export const PaymentSchema = SchemaFactory.createForClass(Payment);
