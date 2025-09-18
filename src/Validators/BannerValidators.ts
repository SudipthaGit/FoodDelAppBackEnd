import { body } from "express-validator";

export class BannerValidators {
    static addBanner() {
        return [
            body('bannerImage', 'Image is required')
                .custom((value, { req }) => {
                    if (!req.file) {
                        throw new Error('Image file is required');
                    }
                    return true;
                })
        ];
    }
}       