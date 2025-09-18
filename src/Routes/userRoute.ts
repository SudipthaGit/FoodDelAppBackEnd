import { Router } from "express";
import { UserController } from "../Controller/UserController";
import { UserValidators } from "../Validators/UserValidators";
import { GlobalMiddleWare } from "../Middlewares/GlobalMiddleWare";
import { globalAgent } from "node:https";

export class userRoute {
    public router: Router;
    constructor() {
        this.router = Router();
        this.getRoutes();
        this.PostRoutes();
        this.patchRoutes();
    }
    getRoutes() {
        // this.router.get('/test1',UserController.signup,UserController.test1);
        this.router.get('/send/verification/email',UserValidators.VerifyResendMail(), UserController.ResendVerificationEmail);
    }
    PostRoutes() {
        this.router.post('/signup', UserValidators.signup(), GlobalMiddleWare.checkError, UserController.signup);
        this.router.post('/login', UserValidators.login(), GlobalMiddleWare.checkError, UserController.login);
        this.router.post('/forgotpassword', UserValidators.ForgotPassword(), GlobalMiddleWare.checkError, UserController.ForgotPassword);
        this.router.post('/resetpasswordverify', UserValidators.ResetPasswordTokenVerify(), GlobalMiddleWare.checkError, UserController.ResetPasswordTokenVerify);
        this.router.post('/resetpassword', UserValidators.ResetPassword(), GlobalMiddleWare.checkError, UserController.ResetPassword);
        //update user details pending
    }
    patchRoutes() {
        this.router.patch('/verifyemail', UserValidators.Email_Verify(), GlobalMiddleWare.checkError,GlobalMiddleWare.authenticate,UserController.verify_Email);
    }
}
export default new userRoute().router;