const express=require("express");
const app=express();
const mongoose=require("mongoose");
const Listing=require("./Models/listing.js");
const path=require("path");
const methodOverride=require("method-override");
const ejsMate=require("ejs-mate");
const wrapAsync=require("./utils/wrapAsync.js");
const Review=require("./Models/review.js");
// const {listingSchema}=require("./Schema.js");

// const validateListing=(req,res,next)=>{
//     let {error} = listingSchema.validate(req.body) ;
//    if(error){
//         throw new ExpressError(400,error);
//     }
//     else{
//         next();
//     }
// };
app.set("view-engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,"public")));
app.use(methodOverride("_method"));
app.engine("ejs",ejsMate);

const ExpressError=require("./utils/ExpressError.js");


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
    res.render("./listings/home.ejs");
});

app.get("/listings",async (req,res)=>{
    let allListing=await Listing.find();
    res.render("./listings/index.ejs",{allListing});
});

app.get("/listings/new",(req,res)=>{
    res.render("./listings/new.ejs");
    }
);

app.get("/listings/:id",async (req,res)=>{
   let {id}=req.params;
   let listing=await Listing.findOne({_id:id});
   res.render("./listings/show.ejs",{listing});
})
;  


app.put("/listings/:id",wrapAsync(async(req,res)=>{
    let {id}=req.params;
    let {title,description,image,price,location,country}=req.body;
    await Listing.findByIdAndUpdate(id,{
       title:title,
       description:description,
       image:image,
       price:price,
       location:location,
       country:country
    });
    res.redirect("/listings");
 }));

app.post ("/listings" ,wrapAsync(async (req,res,next) => {
       
        let {title,description,image,price,location,country} = req.body;
        let newListing=new Listing({
            title:title,
            description: description,
            image:image,
            price:price,
            location:location,
            country:country
        });
        await newListing.save();
        res.redirect("/listings");
}));

app.get("/listings/:id/edit",async(req,res)=>{
    let {id}=req.params;
    let data=await Listing.findOne({_id:id});
    console.log(data);
    res.render("./listings/update.ejs",{id,data});
});

app.delete("/listings/:id",async(req,res)=>{
    let {id}=req.params;
    await Listing.findByIdAndDelete(id);
    res.redirect("/listings");
});

//Review route
app.post("/listings/:id/review",async(req,res)=>{
       let listing= await Listing.findById(req.params.id);
       let {comment,rating}=req.body;
       let newReview=new Review({
        comment:comment,
        rating:rating,
       });
       listing.review.push(newReview);
       await newReview.save();
       await listing.save();
       res.redirect(`/listings/${listing._id}`);
       });

app.all("*",(req,res,next)=>{
     next(new ExpressError(404,"Page not found !")) ;    
});

// Error handling middleware
app.use((err,req,res,next)=>{
    let { statusCode=400 , message="Under maintainance" } = err;    
    res.render("error.ejs",{err})
});


 







