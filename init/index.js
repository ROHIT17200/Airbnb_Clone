const mongoose=require("mongoose");

async function main(){
    await mongoose.connect('mongodb://127.0.0.1:27017/wanderlust');
};

const initdata=require("./data.js");
const Listing=require("../Models/listing.js");

main()
.then((res)=>{
    console.log(res)
})
.catch((err)=>{
    console.log(err);
});

async function initDB(){
  
    await Listing.deleteMany({});
    await Listing.insertMany(initdata.data);
    console.log("Database initialized");}
   
    initDB();

