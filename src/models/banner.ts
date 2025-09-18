import * as mongoose from "mongoose";
import { model } from "mongoose";

const bannerSchema=new mongoose.Schema({
    email:{type:String,require:true},
    fileName:{type:String,require:true},
    filePath:{type:String,require:true},
    status:{type:String,require:true},
    created_on:{type:Date,require:true,default:new Date()},
    modified_on:{type:Date,require:true,default:new Date()},
    updated_at:{type:Date,require:true,default:new Date()}
});

export default model('banners',bannerSchema);