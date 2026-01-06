import { Injectable } from '@nestjs/common';
import { InjectBot } from 'nestjs-telegraf';
import { Telegraf } from 'telegraf';
import { createReadStream } from 'fs';
import { join } from 'path';
import { SendSupportDto } from './dto/bot.dto';

@Injectable()
export class BotService {
    constructor(
        @InjectBot() private readonly bot: Telegraf,
    ) { }
    async sendSupportToGroup(
        data: SendSupportDto,
        file?: Express.Multer.File,
    ) {
        const groupId = Number(process.env.TG_GROUP_ID);

        let text = '🆘 <b>Yangi support xabari</b>\n\n';

        if (data.id) text += `🆔 <b>ID:</b> ${data.id}\n`;
        if (data.role) text += `👤 <b>Rol:</b> ${data.role}\n`;
        if (data.name) text += `🙍 <b>Ism:</b> ${data.name}\n`;
        if (data.company) text += `🏢 <b>Kompaniya:</b> ${data.company}\n`;
        if (data.phone) text += `📞 <b>Telefon:</b> ${data.phone}\n`;
        if (data.email) text += `📧 <b>Email:</b> ${data.email}\n`;

        if (data.message) {
            text += `\n💬 <b>Xabar:</b>\n${data.message}\n`;
        }

        await this.bot.telegram.sendMessage(groupId, text, {
            parse_mode: 'HTML',
        });

        if (!file?.path) return;

        const filePath = join(process.cwd(), file.path);

        if (file.mimetype.startsWith('image/')) {
            try {
                await this.bot.telegram.sendPhoto(
                    groupId,
                    { source: createReadStream(filePath) },
                    { caption: '🖼️ Biriktirilgan rasm' },
                );
                return;
            } catch (err) {
              
                console.warn('PHOTO_FAILED, sending as document');
            }
        }

        await this.bot.telegram.sendDocument(
            groupId,
            { source: createReadStream(filePath) },
            { caption: '📎 Biriktirilgan fayl' },
        );
    }

}
