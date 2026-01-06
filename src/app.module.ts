import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TelegrafModule } from 'nestjs-telegraf';
import { BotController } from './bot.controller';
import { BotService } from './bot.service';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TelegrafModule.forRoot({
      token: process.env.BOT_TOKEN as string,
    }),
  ],
  providers: [ BotService],
  controllers: [BotController],
})
export class AppModule { }
