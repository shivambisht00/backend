import mongoose from "mongoose"

const OrderItemSchema = new mongoose.Schema({

    productId:{
        type : mongoose.Types.ObjectId,
        ref:"product"
    },
    quantity :{
        type : Number , 
        required: true
    }
})

const order_schema = new mongoose.Schema({
orderPrice:{
    type: Number,
    required : true,
},

cusomer :{
    type:mongoose.Types.orderID,
    ref:"user"
},
orderItems :{
    type :[OrderItemSchema]
},

    address:{
        type : String,
        required:true
    },

    status:{
        type : String,
        enum: ["PENDING", "CANCELLED", "DELIVERED"],
        default : "PENDING"
    }

},{timestamps:true})


export const order = mongoose.model("order", order_schema)