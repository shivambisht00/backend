import mongoose from "mongoose"


const product_schema = new mongoose.Schema({

    description :{
        type : String,
        required : true,  
    } ,
    name :{
        type : String,
        required : true
    },

    productImage: {
        type : String, 

    }, 
    price: {
        type: Number,
        default : 0
    },
    stock:{
        type : Number,
        default : 0
    },
    category :{
        type: mongoose.Types.ObjectId,
        ref: "category",
        required : true
    },

    Owner : {
        type : mongoose.Types.ObjectId,
        ref : "user"
    }
},{timestamps:true})


export const product = mongoose.model("product",product_schema)


