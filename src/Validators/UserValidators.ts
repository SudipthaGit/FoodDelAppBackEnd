import { body, query } from "express-validator";
import user from "../models/user";

export class UserValidators {

    static signup() {
        return [
            body('name', 'Name is required').isString(),
            body('email', 'Email is required').isEmail()
            .custom((email, {req}) => {
                return user.findOne({
                    email: email,
                    // type: 'user'
                }).then(user => {
                    if (user) {
                        // throw new Error('User Already Exists');
                        throw('User Already Exists');
                    } else {
                        return true;
                    }
                }).catch(e => {
                    throw new Error(e);
                })
            }),,
            body('password', 'Password is required').isAlphanumeric().isLength({ min: 8,max:20 })
            .withMessage("Password must be between 8-20 Characters"),
            body('type', 'user role is required').isString()
            //body('status', 'status is required').isString(),
            
        ]
    }
    static Email_Verify() {
        return [
            body('email', 'Email is required').isEmail(),
            body('email_verification_token', 'Email Verfication token is required').isNumeric()
        ]
    }
    static VerifyResendMail() {
        return [query('email', 'Email is required').isEmail()];
    }
    static login() {
        return [
            body('email', 'Email is required').isEmail()
            .custom((email, {req}) => {
                return user.findOne({
                    email: email,
                    status:'active',
                    is_email_verify:true
                }).then(user => {
                    if (!user) {
                        // throw new Error('User Already Exists');
                        throw('User Does not Exists');
                    } else {
                        req.user = user; // Store user in request object for later use
                        return true;
                    }
                }).catch(e => {
                    throw new Error(e);
                })
            }),,
            body('password', 'Password is required').isAlphanumeric()
        ]
    }

    static ForgotPassword() {
        return [
            body('email', 'Email is required').isEmail()
        ]
    } 
    
    static ResetPasswordTokenVerify() {
        return [
            body('email', 'Email is required').isEmail(),
            body('otp', 'OTP is required').isNumeric()
        ]
    }

    static ResetPassword() {
        return [
            body('email', 'Email is required').isEmail()
            .custom((email, {req}) => {
                return user.findOne({
                    email: email,
                }).then(user => {
                    if (!user) {
                        // throw new Error('User Already Exists');
                        throw('User Does not Exists');
                    } else {
                        req.user = user; // Store user in request object for later use
                        return true;
                    }
                }).catch(e => {
                    throw new Error(e);
                })
            }), 
            body('password', 'Password is required').isAlphanumeric().isLength({ min: 8,max:20 })
            .withMessage("Password must be between 8-20 Characters"),
            body('otp', 'OTP is required').isNumeric()
        ]
    } 
}