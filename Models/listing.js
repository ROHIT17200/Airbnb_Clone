const mongoose=require("mongoose");
const Review=require("./review.js")
const Schema=mongoose.Schema;

const listingSchema=new Schema({
    title:{
        type:String,
        required:true
    },
    description:{
       type: String,
    },
    
    image:{
        type:String,
        default:"https://images.unsplash.com/photo-1720247521700-3bda3ce35077?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxOXx8fGVufDB8fHx8fA%3D%3D",
        set:(v)=>v===""?"https://images.unsplash.com/photo-1720247521700-3bda3ce35077?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxOXx8fGVufDB8fHx8fA%3D%3D":v,
    },
        price:Number,
       locations:String,
       country:String ,

    review:[{
        type:Schema.Types.ObjectId,
        ref:"Review"
    } ]  
    });

  const Listing=mongoose.model("Listing",listingSchema);
  module.exports=Listing;