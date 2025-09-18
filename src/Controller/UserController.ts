import user from "../models/user";
import { validationResult } from "express-validator";
import { Utils } from "../utils/Utils";
import { NodeMailer } from "../utils/NodeMailer";
import * as bcrypt from "bcrypt";
import { Auth } from "../utils/Auth";


export class UserController {
    static async signup(req, res, next) {
        const EMAIL_VERIFICATION_TOKEN = Utils.generateEmailVerificationToken();
        const email_id = req.body.email;
        console.log("email_id", req.body.type);
        try {
            const HashPwd = await Utils.EncryptPassword(req.body.password);
            const userdetails: any = new user({
                email: req.body.email,
                email_verification_token: EMAIL_VERIFICATION_TOKEN,
                verification_token_time: Date.now() + new Utils().MAX_VERIFICATION_EMAIL_TOKEN_TIME,
                password: HashPwd,
                name: req.body.name,
                type: req.body.type,
                status: 'Inactive'
            });
            userdetails.save();
            if (userdetails) {
                const token = Auth.JwtSignIn({ email: email_id, type: req.body.type, id: userdetails._id });
                // ...existing code...
                res.status(200).send({
                    "success": true,
                    "message": "Sign Up Successful",
                    "token": token,
                    "user": {
                        email: userdetails.email,
                        type: userdetails.type,
                        name: userdetails.name,
                        status: userdetails.status
                    }
                });
                // ...existing code...
            }

            //console.log("user created");
            // await NodeMailer.sendMail({
            //     to: email_id,
            //     subject: 'Email Verification Mail',
            //     html: `<h1>Your Otp is ${EMAIL_VERIFICATION_TOKEN}</h1>`
            // });
            // console.log("mail sent");
            //res.status(200).send("user created");
        }
        catch (err) {
            next(err);
        }


        //let user=new user(userdetails);
        // userdetails.save().then((user) => {
        //     res.send(user);
        // }).catch((err) => {
        //     res.send(err);
        // })
    }
    //#region old code
    // static signup(req, res, next) {

    //     const errors = validationResult(req);
    //     const name = req.body.name;
    //     const email = req.body.email;
    //     const password = req.body.password;
    //     if (!errors.isEmpty()) {
    //         return res.status(400).json({ errors: errors.array().map(x => x.msg) });
    //     }

    //     // const user = new User({
    //     //     email,
    //     //     password
    //     // });

    //     // user.save().then((user) => {
    //     //     res.send(user);
    //     // })
    //     // .catch(e => {
    //     //     next(e);
    //     // });
    // }

    // static test1(req, res, next) {
    //     console.log("test1");
    //     (res as any).msg = "this is a test1";
    //     next();
    // }
    // static test2(req, res) {
    //     console.log("test2");
    //     res.send((res as any).msg);
    // }
    //#endregion

    static async verify_Email(req, res, next) {
        const verification_token = req.body.email_verification_token;
        const email = req.body.email;
        try {
            const data = await user.findOneAndUpdate(
                {
                    email: email,
                    email_verification_token: verification_token,
                    //verification_token_time: { $gt: Date.now() }
                },
                {
                    is_email_verify: true,
                    status: 'active',
                },
                {
                    new: true
                }
            );
            if (data) {
                res.status(200).send(
                    {
                        "success": true,
                        "message": "Verification Done",
                    }
                );
            }
            else {
                throw new Error('Verficitaion failed');
            }

        }
        catch (err) {
            next(err);
        }
    }

    static async ResendVerificationEmail(req, res, next) {
        const email = req.query.email;
        const EMAIL_VERIFICATION_TOKEN = Utils.generateEmailVerificationToken();
        try {
            const data = await user.findOneAndUpdate({
                email: email
            },
                {
                    email_verification_token: EMAIL_VERIFICATION_TOKEN,
                    verification_token_time: Date.now() + new Utils().MAX_VERIFICATION_EMAIL_TOKEN_TIME
                }
            );
            if (data) {
                res.status(200).send({ "success": true, "message": "Verification mail has been sent again" });

            }
            //console.log(data);
            // if (data) {
            //     await NodeMailer.sendMail({
            //         to: email,
            //         subject: 'Resend Email Verification Mail',
            //         html: `<h1>Your Otp is ${EMAIL_VERIFICATION_TOKEN}</h1>`
            //     });
            //     res.status(200).send({ "success": true, "message": "Verification mail has been sent again" });
            // }
            // else {
            //     throw new Error('User not found');
            // }

        }
        catch (err) {
            next(err);
        }
    }

    static async login(req, res, next) {
        try {
            const email = req.body.email;
            const password = req.body.password;
            const EncryptedPassword = req.user.password;
            const data = await Utils.ComparePassword({ password: password, hash: EncryptedPassword });
            if (data) {
                const token = Auth.JwtSignIn({ email: email, type: req.user.type, id: req.user._id });
                res.status(200).send({
                    "success": true,
                    "message": "Login Successful",
                    "token": token,
                    "user": {
                        email: req.user.email,
                        type: req.user.type,
                        name: req.user.name,
                        status: req.user.status
                    }
                });
            }
        }
        catch (err) {
            next(err);
        }
    }

    static async ForgotPassword(req, res, next) {
        const email = req.body.email;
        const reset_password_verification_token = Utils.generateEmailVerificationToken();
        try {
            const data = await user.findOneAndUpdate({
                email: email
            },
                {
                    reset_password_verification_token: reset_password_verification_token,
                    reset_password_verification_token_time: Date.now() + new Utils().MAX_VERIFICATION_EMAIL_TOKEN_TIME
                },
                {
                    new: true
                }
            );
            //console.log(data);

            if (data) {
                res.status(200).send({ "success": true, "message": "reset password otp has been sent via mail" });
                // await NodeMailer.sendMail({
                //     to: email,
                //     subject: 'Resend Email Verification Mail',
                //     html: `<h1>Your Otp is ${reset_password_verification_token}</h1>`
                // });
            }
            else {
                throw new Error('User not found');
            }
        }
        catch (err) {
            next(err);
        }
    }

    static async ResetPasswordTokenVerify(req, res, next) {
        const email = req.body.email;
        const reset_password_verification_token = req.body.otp;
        try {
            const data = await user.findOne({
                email: email,
                reset_password_verification_token: reset_password_verification_token,
                reset_password_verification_token_time: { $gt: Date.now() }
            });
            if (data) {
                res.status(200).send({ "success": true, "message": "Reset Password Token Verified" });
            }
            else {
                throw new Error('Reset Password Token Verification Failed');
            }
        }
        catch (err) {
            next(err);
        }
    }
    static async ResetPassword(req, res, next) {
        const user_id = req.user._id;
        //parse the user id from  user object
        // const user_id = req.user.id;
        const password = req.body.password;
        try {
            const HashPwd = await Utils.EncryptPassword(password);
            const data = await user.findByIdAndUpdate(
                user_id,
                {
                    password: HashPwd,
                    reset_password_verification_token: null,
                    reset_password_verification_token_time: null
                },
                {
                    new: true
                }
            );
            if (data) {
                res.status(200).send({ "success": true, "message": "Password Reset Successful" });
            }
            else {
                throw new Error('Password Reset Failed');
            }
        }
        catch (err) {
            next(err);
        }
    }
}