import { Router } from "express";
import { UserController } from "../Controller/UserController";
import { UserValidators } from "../Validators/UserValidators";
import { GlobalMiddleWare } from "../Middlewares/GlobalMiddleWare";
import { globalAgent } from "node:https";
import { CityValidator } from "../Validators/cityValidator";
import { CityController } from "../Controller/cityController";

export class cityRoute {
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
        this.router.post('/addcity', CityValidator.addCity(), GlobalMiddleWare.checkError, GlobalMiddleWare.authenticate, CityController.addCity);
    }
    patchRoutes() {
    }
}
export default new cityRoute().router;