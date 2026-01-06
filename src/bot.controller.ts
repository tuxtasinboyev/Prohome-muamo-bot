import {
    Body,
    Controller,
    Post,
    UploadedFile,
    UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiBody, ApiConsumes, ApiTags } from '@nestjs/swagger';
import { BotService } from './bot.service';
import { multerConfig } from './multer.config';
import { SendSupportDto } from './dto/bot.dto';

@ApiTags('Telegram Bot')
@Controller('telegram')
export class BotController {
    constructor(private readonly botService: BotService) { }

    @Post('send-file')
    @UseInterceptors(FileInterceptor('file', multerConfig))
    @ApiConsumes('multipart/form-data')
    @ApiBody({
        schema: {
            type: 'object',
            properties: {
                id: { type: 'number', example: 'foydalanuvchining id si' },
                role: { type: 'string', example: 'foydalanuvchining roli' },
                name: { type: 'string', example: 'foydalanuvchining ismi' },
                company: { type: 'string', example: 'foydalanuvchining kompaniyasi' },
                phone: { type: 'string', example: 'foydalanuvchining telefoni' },
                email: { type: 'string', example: 'foydalanuvchining emaili' },
                message: { type: 'string', example: '📎 Fayl bilan xabar' },
                file: {
                    type: 'string',
                    format: 'binary',
                },

            },
        },
    })
    async sendFile(
        @Body() dto: SendSupportDto,
        @UploadedFile() file?: Express.Multer.File,
    ) {
        await this.botService.sendSupportToGroup(dto, file);

        return {
            success: true,
            message: 'Fayl guruhga yuborildi',
            file: file?.filename ? file.filename : undefined,
        };
    }
}
