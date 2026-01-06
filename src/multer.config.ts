import { BadRequestException } from '@nestjs/common';
import { diskStorage } from 'multer';
import { extname } from 'path';

export const multerConfig = {
    storage: diskStorage({
        destination: './uploads', 
        filename: (req, file, cb) => {
            const uniqueName =
                Date.now() + '-' + Math.round(Math.random() * 1e9);
            cb(null, uniqueName + extname(file.originalname));
        },
    }),

    fileFilter: (req, file, cb) => {
        const allowedTypes = [
            'image/png',
            'image/jpeg',
            'image/jpg',
            'application/pdf',
        ];

        if (!allowedTypes.includes(file.mimetype)) {
            return cb(
                new BadRequestException('Faqat rasm yoki PDF fayl yuklash mumkin'),
                false,
            );
        }
        cb(null, true);
    },
};
