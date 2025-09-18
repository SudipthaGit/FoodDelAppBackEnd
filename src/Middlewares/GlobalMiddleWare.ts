import { validationResult } from "express-validator";
import { Auth } from "../utils/Auth";

export class GlobalMiddleWare{
    static checkError(req,res,next){
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            //console.log("Validation error");
            // return res.status(400).json({ errors: errors.array().map(x => x.msg) });
            next(new Error(errors.array()[0].msg));
        }    
        else{
            next();
        }
    }    

    static async authenticate(req, res, next) {
        const token = req.headers.authorization?.split(' ')[1];
        if (!token) {
            return res.status(401).json({ message: 'Unauthorized' });
        }
        try {
            const decoded = await Auth.JwtVerify(token);
            req.user = decoded;
            next();
        } catch (error) {
            return res.status(401).json({ message: 'Invalid token' });
        }
    }
    static async checkAdmin(req, res, next) {
        const user = req.user;
        if(  user.type !== 'Admin') {
            req.errorStatus = 401;
            next(new Error('You are an Unauthorised User'));
        }
        next();
    }
}