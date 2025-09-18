import * as mongoose from "mongoose";
import { model } from "mongoose";

const userSchema=new mongoose.Schema({
    email:{type:String,require:true},
    is_email_verify:{type:Boolean,require:true,default:false},
    email_verification_token:{type:Number,require:true},
    verification_token_time: {type:Date,require:true},
    reset_password_verification_token:{type:Number,require:false},
    reset_password_verification_token_time: {type:Date,require:false},
    password:{type:String,require:true},
    name:{type:String,require:true},
    type:{type:String,require:true},
    status:{type:String,require:true},
    created_on:{type:Date,require:true,default:new Date()},
    modified_on:{type:Date,require:true,default:new Date()},
    updated_at:{type:Date,require:true,default:new Date()}
});

export default model('users',userSchema);