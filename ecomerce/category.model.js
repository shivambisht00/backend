import mongoose from 'mongoose'


const category_schema = new mongoose.Schema({

    name: {
        type : string, 
        required : true,
    }

},{timestamps: true})

export const category = mongoose.model("category", category_schema)