import { Processor, WorkerHost } from '@nestjs/bullmq';
import { QueueName } from './queue.enum';
import { User } from './users';

@Processor(QueueName.SMS)
export class SmsConsumer extends WorkerHost {
  async process(job: any, token?: string) {
    const { name, data } = job;
    switch (name) {
      case 'send-sms':
        await this.singleSms(data.users);
        break;
      case 'send-email':
        await this.singleEmail(data.users);
        break;
      default:
        break;
    }
  }

  async singleSms(users: User[]) {
    for (const user of users) {
      await new Promise((resolve, reject) => {
        setTimeout(() => {
          console.log('send Sms : ' + user.fullName + ' : ' + user.mobile);
          resolve(true);
        }, 500);
      });
    }
  }
  async singleEmail(users: User[]) {
    for (const user of users) {
      await new Promise((resolve, reject) => {
        setTimeout(() => {
          console.log('send Email : ' + user.fullName);
          resolve(true);
        }, 500);
      });
    }
  }
}
