import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { PaymentsModule } from './payments/payments.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, // Makes environment variables globally accessible
    }),
    MongooseModule.forRoot(process.env.MONGO_URI || 'mongodb://localhost:27017/payments', {
      dbName: 'payments', // Optional: sets DB name explicitly
    }),
    AuthModule,
    PaymentsModule,
  ],
})
export class AppModule {}
