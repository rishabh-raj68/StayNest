import express from 'express';
const app= express();
import mongoose from 'mongoose';
const PORT=6060;
import Listing from './models/listing.js';
import path from 'path';
import { fileURLToPath } from "url";
import methodOverride from 'method-override';
import ejsMate from "ejs-mate";
import wrapAsync from "./utils/wrapAsync.js";
import ExpressError from './utils/ExpressError.js';
import { listingSchema, reviewSchema } from "./schema.js";
import Review from "./models/review.js";

main()
    .then(() => {
        console.log("MongoDB connected successfully");
    })
    .catch((err) => {
        console.log(err);
    });

async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/wanderlust");
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride("_method"));
app.engine("ejs", ejsMate);
app.use(express.static(path.join(__dirname, "/public")));

app.get("/", (req,res) => {
    res.send("root is working");
});

const validateListing = (req,res,next) => {
   let {error} = listingSchema.validate(req.body);
    
    if(error){
        let errMsg = error.details.map((el) => el.message).join(",");
        throw new ExpressError(400,errMsg);
    }else{
        next();
    }
};

const validateReview = (req,res,next) => {
   let {error} = reviewSchema.validate(req.body);
    
    if(error){
        let errMsg = error.details.map((el) => el.message).join(",");
        throw new ExpressError(400,errMsg);
    }else{
        next();
    }
};

//Index Route to display all listings
app.get("/listings", wrapAsync(async (req,res) => {
   const allListings= await Listing.find({});
//    console.log("Total Listings:", allListings.length);
//     console.log(allListings);

   res.render("listings/index.ejs", {allListings});   
})
);


//new Route
app.get("/listings/new", (req,res)=> {
    res.render("listings/new.ejs");
})

//show Route
app.get("/listings/:id", wrapAsync( async(req,res) => {
    let {id} = req.params;
    const listing = await Listing.findById(id);
    console.log(listing);
    res.render("listings/show.ejs", {listing});

})
);

//create route-----
app.post("/listings",validateListing, wrapAsync( async (req, res, next) => {
    // let result = listingSchema.validate(req.body);
    // console.log(result);
    // if(result.error){
    //     throw new ExpressError(400,result.err);
    // }
    
    const newListing = new Listing(req.body.listing);   
    await newListing.save();
    res.redirect("/listings");
    
})
);

//Edit Route-----
app.get("/listings/:id/edit", wrapAsync( async (req,res) => {
    let {id} = req.params;
    const listing = await Listing.findById(id);
    res.render("listings/edit.ejs", {listing});
})
);

//update Route
app.put("/listings/:id",validateListing, wrapAsync( async(req,res) => {
    
    let {id} = req.params;
    await Listing.findByIdAndUpdate(id, {...req.body.listing});
    res.redirect(`/listings/${id}`);
})
);

//delte Route---
app.delete("/listings/:id", wrapAsync( async(req,res) => {
    let {id} = req.params;
    const deletedListing= await Listing.findByIdAndDelete(id);
    console.log("Deleted Listing:", deletedListing);
    res.redirect("/listings");
})
);

//Review
//post route for reviews

  app.post("/listings/:id/reviews", validateReview,wrapAsync( async(req,res) => {
    let listing = await Listing.findById(req.params.id);
    let newReview = new Review(req.body.review);

    listing.reviews.push(newReview);

    await newReview.save();
    await listing.save();

    res.redirect(`/listings/${listing._id}`);
  
  }));




// app.get("/testListing", async(req,res) => {
//      let sampleListing = new Listing({
//         title: "My New Villa",
//         description: "By the beach",
//         price: 1200,
//         location: "Calanguta Goa",
//         country: "India",
//      });
//      await sampleListing.save();
//      console.log("sample was  saved");
//      res.send("successful testing")
     
// })


app.all("/{*any}", (req, res, next) => {
    next(new ExpressError(404, "Page Not Found"));
});

app.use((err, req, res, next) => {
  let {statusCode=500, message="something went wrong"} = err;
  res.status(statusCode).render("error.ejs", {message});
//res.status(statusCode).send(message);
  
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});