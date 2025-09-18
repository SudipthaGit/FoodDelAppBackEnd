import Category from "../models/Category";
import city from "../models/city";
import restaurant from "../models/restaurant";

import user from "../models/user";
import { Utils } from "../utils/Utils";

export class RestaurantController {
    // Controller methods go here
    static async addRestaurant(req, res, next) {

        console.log(req.user.id);
        const resdata = req.body;
        const path = req.file.path;
        //const verification_token = Utils.generateEmailVerificationToken();
        try {
            // // create restaurant user
            // const hash = await Utils.EncryptPassword(restaurant.password);
            // const data = {
            //     email: restaurant.email,
            //     verification_token,
            //     verification_token_time: Date.now() + new Utils().MAX_VERIFICATION_EMAIL_TOKEN_TIME,
            //     phone: restaurant.phone,
            //     password: hash,
            //     name: restaurant.name,
            //     type: 'restaurant',
            //     status: 'active'
            // };
            // const user = await new user(data).save();

            // create restaurant
            let restaurant_data: any = {
                name: resdata.res_name,
                // short_name: restaurant.short_name,
                location: JSON.parse(resdata.location),
                address: resdata.address,
                openTime: resdata.openTime,
                closeTime: resdata.closeTime,
                status: resdata.status,
                cuisines: JSON.parse(resdata.cuisines),
                price: parseInt(resdata.price),
                delivery_time: parseInt(resdata.delivery_time),
                city_id: resdata.city_id,
                user_id: req.user.id,
                cover: path
            };
            if (resdata.description) restaurant_data = { ...restaurant_data, description: resdata.description };
            const restaurantDoc = await new restaurant(restaurant_data).save();
            console.log('restaurantDoc', restaurantDoc);
            // create categories
            const categoriesData = JSON.parse(resdata.categories).map(x => {
                return { name: x, restaurant_id: restaurantDoc._id, created_at: new Date(), created_by: req.user.id };
            });
            console.log(categoriesData);
            const categories = await Category.insertMany(categoriesData);

            res.status(200).send({
                "success": true,
                "message": "Insert Restaurant Successful",

            });

            // send mail to restaurant user for verification
            // await NodeMailer.sendMail({
            //     to: [user.email],
            //     subject: 'Email Verification',
            //     html: `<h1>Your Otp is ${verification_token}</h1>`
            // });
        } catch (e) {
            next(e);
        }
    }
}