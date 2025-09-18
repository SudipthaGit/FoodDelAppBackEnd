import * as bcrypt from "bcrypt";
import multer = require("multer");

const storageoption = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, './src/uploads/images/' + file.fieldname);
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
        cb(null, file.fieldname + '-' + uniqueSuffix)
    }
});

function fileFilter(req, file, cb) {
    if (file.size > 1024 * (1024*5)) { // 1MB limit
        return cb(new Error('File size exceeds 5MB!'), false);
    }
    else if (file.mimetype !== 'image/png' && file.mimetype !== 'image/jpeg' && file.mimetype !== 'image/gif') {
        return cb(new Error('Only PNG, JPEG and GIF files are allowed!'), false);
    }
    else {
        return cb(null, true);
    }
}


export class Utils {
    public MAX_VERIFICATION_EMAIL_TOKEN_TIME = 5 * 60 * 1000;
    public ImageUpload = multer({
        storage: storageoption,
        // limits: {
        //     fileSize: 1024 * (1024*5) // 5MB limit
        // },
        fileFilter: fileFilter
    });

    static generateEmailVerificationToken(digit: number = 6) {
        const digits = "0123456789";
        let otp = '';
        for (let i = 0; i < digit; i++) {
            otp += Math.floor(Math.random() * 10);
        }
        return parseInt(otp);
    }

    static EncryptPassword(password: string) {
        return new Promise((resolve, reject) => {
            bcrypt.hash(password, 10, (err, hash) => {
                if (err) {
                    reject(err);
                }
                resolve(hash);
            });
        });
    }

    static ComparePassword(data: { password: string, hash: string }): Promise<any> {
        return new Promise((resolve, reject) => {
            bcrypt.compare(data.password, data.hash, function (err, result) {
                if (err) {
                    reject(err);
                }
                else if (!result) {
                    reject(new Error("Password does not match"));
                }
                else {
                    resolve(result);
                }
            });
        });
    }
}