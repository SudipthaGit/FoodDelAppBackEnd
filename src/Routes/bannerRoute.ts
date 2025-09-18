import { Router } from "express";
import { BannerController } from "../Controller/BannerController";
import { BannerValidators } from "../Validators/BannerValidators";
import { GlobalMiddleWare } from "../Middlewares/GlobalMiddleWare";
import { Utils } from "../utils/Utils";


export class bannerRoute {
    public router: Router;
    constructor() {
        this.router = Router();
        this.getRoutes();
        this.PostRoutes();
        this.patchRoutes();
    }
    getRoutes() {
    }
    PostRoutes() {
        this.router.post('/uploadbanner',GlobalMiddleWare.authenticate,GlobalMiddleWare.checkAdmin,new Utils().ImageUpload.single("bannerImage"),BannerValidators.addBanner(),GlobalMiddleWare.checkError, BannerController.addBanner);
    }
    patchRoutes() {         
    }
}
export default new bannerRoute().router;