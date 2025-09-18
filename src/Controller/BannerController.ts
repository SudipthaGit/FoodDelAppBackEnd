import banner from "../models/banner";

export class BannerController {
    static async addBanner(req, res, next) {
        try {
            const bannerData =  new banner({
                email: req.user.email,
                fileName: req.file.filename,
                filePath: req.file.path,
                status: 'active',
                created_on: new Date()
            });
            // Save the banner data to the database
            bannerData.save();
            res.status(201).json({ message: "Banner added successfully", data: bannerData });
        } catch (error) {
            next(error);
        }
    }
}