import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { BullModule } from '@nestjs/bullmq';
import { QueueName } from './queue.enum';
import { SmsConsumer } from './sms.consumer';

@Module({
  imports: [
    BullModule.forRoot({
      connection: {
        host: 'localhost',
        port: 6379,
      },
    }),
    BullModule.registerQueue({
      name: QueueName.SMS,
    }),
  ],
  controllers: [AppController],
  providers: [AppService, SmsConsumer],
})
export class AppModule {}
