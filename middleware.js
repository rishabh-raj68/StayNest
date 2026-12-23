import Listing from "./models/listing.js";
import Review from "./models/review.js";
import ExpressError from './utils/ExpressError.js';
import { listingSchema , reviewSchema} from "./schema.js";

const isLoggedIn = (req, res, next) => {
    if (!req.isAuthenticated()) {
        req.session.redirectUrl = req.originalUrl;
        req.flash("error", "You must be logged in to create a listing!");
        return res.redirect("/login");
    }
    next();
};

export default isLoggedIn;

export const saveRedirectUrl = (req,res,next) => {
    if(req.session.redirectUrl){
        res.locals.redirectUrl = req.session.redirectUrl;
    }
    next();
};

export const isOwner = async (req,res,next) => {
    let {id} = req.params;
    let listing = await Listing.findById(id);
    if(!listing.owner._id.equals(res.locals.currUser._id)) {
        req.flash("error", "you are not owner of this listing");
      return  res.redirect(`/listings/${id}`);
    }
    next();
};

export const validateListing = (req,res,next) => {
   let {error} = listingSchema.validate(req.body);
    
    if(error){
        let errMsg = error.details.map((el) => el.message).join(",");
        throw new ExpressError(400,errMsg);
    }else{
        next();
    }
};

 export const validateReview = (req,res,next) => {
   let {error} = reviewSchema.validate(req.body);
    
    if(error){
        let errMsg = error.details.map((el) => el.message).join(",");
        throw new ExpressError(400,errMsg);
    }else{
        next();
    }
};

export const isReviewAuthor = async (req,res,next) => {
    let {id,reviewId} = req.params;
    let review = await Listing.findById(reviewId);
    if(!review.author.equals(res.locals.currUser._id)) {
        req.flash("error", "you are not author of this review");
      return  res.redirect(`/listings/${id}`);
    }
    next();
};