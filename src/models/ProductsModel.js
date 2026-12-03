import mongoose from "mongoose";

const prodcutSchema = new mongoose.Schema({
    name : String,
    category : String,
    price : Number,
    stock : Number,
    seller : {type : mongoose.Schema.Types.ObjectId, ref : 'User'}
})

const Product = mongoose.model("product", prodcutSchema)
export default Product