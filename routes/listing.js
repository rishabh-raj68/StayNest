import express from "express";
import wrapAsync from "../utils/wrapAsync.js";
import ExpressError from '../utils/ExpressError.js';
import { listingSchema } from "../schema.js";
import Listing from '../models/listing.js';


const validateListing = (req,res,next) => {
   let {error} = listingSchema.validate(req.body);
    
    if(error){
        let errMsg = error.details.map((el) => el.message).join(",");
        throw new ExpressError(400,errMsg);
    }else{
        next();
    }
};


const app = express();
const router = express.Router();

//Index Route to display all listings
router.get("/", wrapAsync(async (req,res) => {
   const allListings= await Listing.find({});
   res.render("listings/index.ejs", {allListings});   
})
);


//new Route
router.get("/new", (req,res)=> {
    res.render("listings/new.ejs");
})

//show Route
router.get("/:id", wrapAsync( async(req,res) => {
    let {id} = req.params;
    const listing = await Listing.findById(id).populate("reviews");
    if(!listing){
        req.flash("error", "Listing you requested for does not exit!");
        res.redirect("/listings");
    }
    
    res.render("listings/show.ejs", {listing});

})
);

//create route-----
router.post("/",validateListing, wrapAsync( async (req, res, next) => {
    
    const newListing = new Listing(req.body.listing);   
    await newListing.save();
    req.flash("success", "New Listing Created");
    res.redirect("/listings");
    
})
);

//Edit Route-----
router.get("/:id/edit", wrapAsync( async (req,res) => {
    let {id} = req.params;
    const listing = await Listing.findById(id);
     if(!listing){
        req.flash("error", "Listing you requested for does not exit!");
        res.redirect("/listings");
    }
    res.render("listings/edit.ejs", {listing});
})
);

//update Route
router.put("/:id",validateListing, wrapAsync( async(req,res) => {
    
    let {id} = req.params;
    await Listing.findByIdAndUpdate(id, {...req.body.listing});
    req.flash("success", "Listing Updated");
    res.redirect(`/listings/${id}`);
})
);

//delte Route---
router.delete("/:id", wrapAsync( async(req,res) => {
    let {id} = req.params;
    const deletedListing= await Listing.findByIdAndDelete(id);
    console.log("Deleted Listing:", deletedListing);
    req.flash("success", "Listing Deleted!");
    res.redirect("/listings");
})
);

export default router;