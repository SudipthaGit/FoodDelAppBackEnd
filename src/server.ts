import * as mongoose from "mongoose";
import * as express from 'express';
import * as bodyparser from "body-parser";
import { getEnvVariable } from "./enviroment/environment";
import userRoute from "./Routes/userRoute";
import bannerRoute from "./Routes/bannerRoute";
import cityRoute from "./Routes/cityRoute";
import RestaurantRoute from "./Routes/RestaurantRoute";
import restaurant from "./models/restaurant";

export class server{
    public app:express.Application=express();
    constructor(){
        this.setConfig();
        this.setRoutes();
        this.error404Handler();
        this.HandleErrors();
    }
    setConfig(){
        this.ConnectToMongoDB();
        this.configuireBodyParser();
    }
    setRoutes(){
        this.app.use('/api/user',userRoute);
        this.app.use('/api/banner',bannerRoute);
        this.app.use('/api/city',cityRoute);
        this.app.use('/src/uploads/images',express.static('src/uploads/images'));
        this.app.use('/api/restaurant',RestaurantRoute);
    }
    ConnectToMongoDB(){
        mongoose.connect(getEnvVariable().db_URI)
        .then(()=>{
            console.log('connected to Mongodb');
        });
    }
    configuireBodyParser(){
        this.app.use(bodyparser.urlencoded({
            extended:true
        }));
    }
    error404Handler(){
        this.app.use((req,res)=>{
            res.status(404).json({
                message:"Error 404",
                status_code:404
            });
        })
    }
    HandleErrors(){
        this.app.use((error,req,res,next)=>{
            const error_Status=req.errorStatus || 500;
            res.status(error_Status).json({
                message:error.message || "something went wrong",
                status_code:error_Status
            });
        })
    }
}