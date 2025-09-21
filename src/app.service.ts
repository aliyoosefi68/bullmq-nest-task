import { InjectQueue } from '@nestjs/bullmq';
import { Injectable } from '@nestjs/common';
import { Queue } from 'bullmq';
import { QueueName } from './queue.enum';
import { users } from './users';

@Injectable()
export class AppService {
  constructor(@InjectQueue(QueueName.SMS) private sendConsumer: Queue) {}
  async sendQueueSms() {
    await this.sendConsumer.add(
      'send-sms',
      { users },
      { removeOnComplete: true },
    );
    return {
      message: 'added sms to queue',
    };
  }
  async sendQueueEmail() {
    await this.sendConsumer.add(
      'send-email',
      { users },
      { removeOnComplete: true },
    );
    return {
      message: 'added email to queue',
    };
  }
}
