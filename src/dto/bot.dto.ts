import { ApiPropertyOptional } from '@nestjs/swagger';

export class SendSupportDto {
    @ApiPropertyOptional({
        example: 12,
        description: 'Foydalanuvchi ID raqami',
    })
    id?: number;

    @ApiPropertyOptional({
        example: 'client',
        description: 'Foydalanuvchi roli (client, admin, manager va h.k.)',
    })
    role?: string;

    @ApiPropertyOptional({
        example: 'Omadbek',
        description: 'Foydalanuvchining ismi',
    })
    name?: string;

    @ApiPropertyOptional({
        example: 'Prohome',
        description: 'Foydalanuvchi kompaniyasi',
    })
    company?: string;

    @ApiPropertyOptional({
        example: '+998901234567',
        description: 'Foydalanuvchi telefon raqami',
    })
    phone?: string;

    @ApiPropertyOptional({
        example: 'omadbek@mail.com',
        description: 'Foydalanuvchi email manzili',
    })
    email?: string;

    @ApiPropertyOptional({
        example: 'Login ishlamayapti',
        description: 'Foydalanuvchi yozgan xabar',
    })
    message?: string;
}
