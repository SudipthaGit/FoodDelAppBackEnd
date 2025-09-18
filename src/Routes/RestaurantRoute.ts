import { Router } from "express";
import { GlobalMiddleWare } from "../Middlewares/GlobalMiddleWare";
import { globalAgent } from "node:https";
import { CityValidator } from "../Validators/cityValidator";
import { CityController } from "../Controller/cityController";
import { RestaurantValidators } from "../Validators/RestaurantValidators";
import { RestaurantController } from "../Controller/RestaurantController";
import { Utils } from "../utils/Utils";

export class restaurantRoute {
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
        this.router.post('/create', GlobalMiddleWare.authenticate, GlobalMiddleWare.checkAdmin, new Utils().ImageUpload.single('restaurantImages'), RestaurantValidators.addRestaurant(), GlobalMiddleWare.checkError, RestaurantController.addRestaurant);
    }
    patchRoutes() {
    }
}
export default new restaurantRoute().router;