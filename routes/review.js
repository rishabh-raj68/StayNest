import express from "express";
const router = express.Router({mergeParams: true});
import wrapAsync from "../utils/wrapAsync.js";
import ExpressError from '../utils/ExpressError.js';

import Review from "../models/review.js";
import Listing from "../models/listing.js";

import isLoggedIn, { isReviewAuthor, validateReview } from "../middleware.js";
import createReview, { destroyReview } from "../controllers/review.js";


  
router.post(
    "/",
    isLoggedIn,
    validateReview,
    wrapAsync(createReview));


  //Delte Route for reviews
    router.delete("/:reviewId",isLoggedIn,isReviewAuthor, wrapAsync(destroyReview))

    export default router;