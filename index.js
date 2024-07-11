const express=require("express");
const app=express();
const path=require("path");
const methodOverride=require("method-override");
app.set("view-engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,"public")));
app.use(methodOverride("_method"));

const mongoose=require("mongoose");
const Listing=require("./Models/listing.js");
port=3000;
//connection with database
async function main(){
    await mongoose.connect('mongodb://127.0.0.1:27017/wanderlust');
}

main()
.then((res)=>{
    console.log(res)
})
.catch((err)=>{
    console.log(err);
});



app.listen(port,()=>{
    console.log("Welcome to Server")
});

app.get("/",(req,res)=>{
    res.send("Welcome to root ");
});

app.get("/listings",async (req,res)=>{
    let allListing=await Listing.find();
    res.render("./listings/index.ejs",{allListing});
});

app.get("/listings/new",(req,res)=>{
    res.render("./listings/new.ejs");

});
app.get("/listings/:id",async (req,res)=>{
    let {id}=req.params;
    let listing=await Listing.findOne({_id:id});
    res.render("./listings/show.ejs",{listing});

});  

app.put("/listings/:id",async(req,res)=>{
    let {id}=req.params;
    console.log(id);
    let {title,description,image,price,location,country}=req.body;
    res.send(title)
    await Listing.findByIdAndUpdate(id,{
       title:title,
       description:description,
       image:image,
       price:price,
       location:location,
       country:country
    });
    res.redirect("/listings");
 });

app.post ("/listings" , async (req,res) => {
        let {title,description,image,price,location,country} = req.body;
        let newListing=new Listing({
            title:title,
            description: description,
            image:image,
            price:price,
            location: location,
            country:country
        });
        await newListing.save();
        res.redirect("/listings");
        
});

app.get("/listings/:id/edit",async(req,res)=>{
   let {id}=req.params;
    res.render("./listings/update.ejs",{id});

});

app.delete("/listings/:id",async(req,res)=>{
    let {id}=req.params;
    await Listing.findByIdAndDelete(id);
    res.redirect("/listings");
})








