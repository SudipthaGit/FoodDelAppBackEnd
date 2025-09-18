import * as mongoose from "mongoose";
import { model } from "mongoose";

const CitySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  lat: {
    type: Number,
    required: true
  },
  lan: { // note: 'lan' is used instead of 'lng' or 'lon' as per your structure
    type: Number,
    required: true
  },
  isactive: {
    type: Boolean,
    default: true
  },
  created_at: {
    type: Date,
    default: Date.now
  },
  modified_at: {
    type: Date,
    default: Date.now
  }
});

// // Optional: Add a pre-save hook to update modified_at before saving
// CitySchema.pre('save', function (next) {
//   this.modified_at = new Date();
//   next();
// });
export default model('cities',CitySchema);