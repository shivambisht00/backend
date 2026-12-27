import mongoose from 'mongoose'

const user_schema = new mongoose.Schema({

username:{
    type : String , 
    required: true,
    unique : true,
    lowercase : true
},

emai :{
    type :String, 
    required : true, 
    unique : true,
    lowercase : true
}, 

password :{
    type : String, 
    required :[true, " mandatory to fill this field"]

}

},{timestamps:true})


export const user = mongoose.model('user', user_schema)