import * as mongoose from "mongoose";
import { model } from "mongoose";


const CategorySchema = new mongoose.Schema({
   restaurant_id: { type: mongoose.Types.ObjectId, ref: 'restaurants', required: true },
    name: { type: String, required: true },
    created_at: { type: Date, required: true, default: new Date()},
    created_by: { type: mongoose.Types.ObjectId, ref: 'users', required: true },
    updated_at: { type: Date, required: true, default: new Date()}
});

export default model('Category', CategorySchema);
