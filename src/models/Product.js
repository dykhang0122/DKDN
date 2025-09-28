import { number, required } from "joi";
import mongoose from "mongoose";

const productSchema = new mongoose.Schema ({
  name: {
    type: String, 
    required: true,   
  },
    price: {
    type: Number, 
    required: true,   
  },
    description: {
    type: String,    
  },
},
{
 timestamps: true, versionKey: false
}
);
export default mongoose.model("Product", productSchema);