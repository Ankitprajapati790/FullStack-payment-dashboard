import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Payment } from './schemas/payment.schema'; // ✅ FIXED path
import { CreatePaymentDto } from './dto/create-payment.dto';
import { PaymentsGateway } from './payments.gateway'; // ✅ WebSocket gateway import

@Injectable()
export class PaymentsService {
  constructor(
    @InjectModel(Payment.name) private model: Model<Payment>,
    private readonly gateway: PaymentsGateway, // ✅ Inject WebSocket gateway
  ) {}

  async create(dto: CreatePaymentDto): Promise<Payment> {
    const payment = await this.model.create(dto);
    this.gateway.emitNewPayment(payment); // ✅ Emit WebSocket event
    return payment;
  }

  async findAll(query: any): Promise<{ items: Payment[] }> {
    const { status, method, from, to, page = 1 } = query;
    const filter: any = {};

    if (status) filter.status = status;
    if (method) filter.method = method;
    if (from || to) {
      filter.createdAt = {};
      if (from) filter.createdAt.$gte = new Date(from);
      if (to) filter.createdAt.$lte = new Date(to);
    }

    const items = await this.model
      .find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * 10)
      .limit(10)
      .exec();

    return { items };
  }

  async findOne(id: string): Promise<Payment> {
    return this.model.findById(id).exec();
  }

  async getStats() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const startOfWeek = new Date();
    startOfWeek.setDate(today.getDate() - 6);
    startOfWeek.setHours(0, 0, 0, 0);

    const todayPayments = await this.model.countDocuments({ createdAt: { $gte: today } });
    const weekPayments = await this.model.countDocuments({ createdAt: { $gte: startOfWeek } });
    const totalRevenueAgg = await this.model.aggregate([
      { $match: { status: 'success' } },
      { $group: { _id: null, total: { $sum: '$amount' } } },
    ]);
    const failedTransactions = await this.model.countDocuments({ status: 'failed' });

    const last7days = await this.model.aggregate([
      {
        $match: { createdAt: { $gte: startOfWeek }, status: 'success' },
      },
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
          revenue: { $sum: '$amount' },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    const labels = last7days.map((x) => x._id);
    const values = last7days.map((x) => x.revenue);

    return {
      todayPayments,
      weekPayments,
      totalRevenue: totalRevenueAgg[0]?.total || 0,
      failedTransactions,
      revenue: { labels, values },
    };
  }
}
