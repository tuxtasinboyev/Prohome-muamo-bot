import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TelegrafModule } from 'nestjs-telegraf';
import { BotController } from './bot.controller';
import { BotService } from './bot.service';
import { AppUpdate } from './bot.update';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TelegrafModule.forRoot({
      token: process.env.BOT_TOKEN as string,
    }),
  ],
  providers: [AppUpdate, BotService],
  controllers: [BotController],
})
export class AppModule { }
